import api from "./Axios";
import { HomeEndpoints } from "../common/EndPoints";

export const getLatestModels = async () => {
  return await api.get(HomeEndpoints.latestModels);
};
