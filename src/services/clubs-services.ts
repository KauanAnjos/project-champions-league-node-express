import { findAllClubs } from "../repositories/clubs-repository";
import * as HttpResponse from "../utils/http-helper";

export const getClubService = async () => {
  let data = await findAllClubs();
  let response = null;

  if (Object.keys(data).length !== 0) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }

  return response;
};
