import { AxiosHeaders, type AxiosResponse } from "axios";

import adamFr from "@/assets/prophet-stories/adam.fr.json";

import type { RawProphetStory } from "./models/raw-prophet-story";

export function fetchProphetStories(): Promise<AxiosResponse<RawProphetStory[]>> {
  const headers = new AxiosHeaders();
  const config = { headers };
  const response: AxiosResponse<RawProphetStory[]> = {
    data: [adamFr] as RawProphetStory[],
    status: 200,
    statusText: "OK",
    headers: {},
    config,
  };
  return Promise.resolve(response);
}
