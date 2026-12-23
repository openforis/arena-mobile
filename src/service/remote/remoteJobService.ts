import { RemoteService } from "./remoteService";
import { ArenaUuid } from "@openforis/arena-core";

const fetchJob = async (jobUuid: ArenaUuid) =>
  RemoteService.get(`api/jobs/${jobUuid}`);

// best-effort: cancels the current user's active job (e.g. the data restore job running after
// a records upload) - the server may not be able to actually stop it, or may take a while to
// notice
const cancelActiveJob = async () => RemoteService.del("api/jobs/active");

export const RemoteJobService = {
  fetchJob,
  cancelActiveJob,
};
