import api from './api';

export const getMoviesByPlatform = async (platformId, genreId = null) => {
  const params = {};
  if (genreId !== null) {
    params.genreId = genreId;
  }
  const response = await api.get(`/movies/platform/${platformId}`, { params });
  return response.data;
};

export const getMovieById = async (id) => {
  const response = await api.get(`/movies/${id}`);
  return response.data;
};

export const searchMovies = async (query) => {
  const response = await api.get('/movies/search', { params: { query } });
  return response.data;
};

