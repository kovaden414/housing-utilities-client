
import { createStore } from 'vuex';
import axios from 'axios';

const STORAGE_KEY = 'housing-requests';
const OLD_STORAGE_KEY = 'housing-custom-requests';

function getStoredRequests(key) {
    try {
        const value = localStorage.getItem(key);

        if (value === null) {
            return null;
        }

        const requests = JSON.parse(value);

        return Array.isArray(requests) ? requests : null;
    } catch {
        return null;
    }
}

function saveRequests(requests) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(requests)
    );
}

export default createStore({
    state: {
        requests: [],
        error: ''
    },

    getters: {
        allRequests(state) {
            return state.requests;
        },

        plannedRequests(state) {
            return state.requests.filter(
                request => request.status === 'Запланована'
            );
        }
    },

    mutations: {
        setRequests(state, requests) {
            state.requests = requests;
        },

        setError(state, message) {
            state.error = message;
        },

        addRequest(state, request) {
            state.requests.push(request);
            saveRequests(state.requests);
        },

        updateRequest(state, updatedRequest) {
            const index = state.requests.findIndex(
                request => request.id === updatedRequest.id
            );

            if (index !== -1) {
                state.requests.splice(index, 1, updatedRequest);
                saveRequests(state.requests);
            }
        },

        deleteRequest(state, id) {
            state.requests = state.requests.filter(
                request => request.id !== id
            );

            saveRequests(state.requests);
        }
    },

    actions: {
        async loadRequests({ commit }) {
            const savedRequests = getStoredRequests(STORAGE_KEY);

            if (savedRequests !== null) {
                commit('setRequests', savedRequests);
                commit('setError', '');
                return;
            }

            try {
                const response = await axios.get('/data/requests.json');

                const oldCustomRequests =
                    getStoredRequests(OLD_STORAGE_KEY) || [];

                commit('setRequests', [
                    ...response.data,
                    ...oldCustomRequests
                ]);

                commit('setError', '');
            } catch (error) {
                commit('setRequests', []);
                commit('setError', 'Не вдалося завантажити заявки');
                console.error(error);
            }
        },


        addRequest({ commit, state }, request) {
            const maxId = state.requests.reduce(
                (max, item) => Math.max(max, Number(item.id) || 0),
                0
            );

            commit('addRequest', {
                ...request,
                id: maxId + 1,
                status: 'Нова',
                brigade: 'Не призначено'
            });
        },

        updateRequest({ commit }, request) {
            commit('updateRequest', request);
        },

        deleteRequest({ commit }, id) {
            commit('deleteRequest', id);
        }
    }
});
