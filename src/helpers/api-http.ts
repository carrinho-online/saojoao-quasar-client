import axios from 'axios';

const { ENDPOINT_URL } = process.env;
export const getAPIHttp = () => axios.create({
  baseURL: ENDPOINT_URL,
});

export const publicHTTP = getAPIHttp();
