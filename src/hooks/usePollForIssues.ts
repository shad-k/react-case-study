import { useEffect, useRef, useState } from "react";
import { useIssueStore } from "../store/useIssueStore";
import { Issue } from "../types";
import { mockFetchIssues } from "../utils/api";

const MAX_RETRIES = 5;

const usePollingForIssues = () => {
  const [isLoading, setIsLoading] = useState(false);
  const retryCountRef = useRef(0);
  const isRetryingRef = useRef(false);

  const setIssues = useIssueStore((s) => s.setIssues);
  const pollingInterval = useIssueStore((s) => s.pollingInterval);
  const setLastSync = useIssueStore((s) => s.setLastSync);

  const pollIssues = async () => {
    setIsLoading(true);
    try {
      const data: Issue[] = await (mockFetchIssues() as Promise<Issue[]>);
      setIssues(data);
      setLastSync(new Date());

      retryCountRef.current = 0;
      isRetryingRef.current = false;
    } catch (e) {
      console.error("Polling error:", e);

      if (retryCountRef.current < MAX_RETRIES) {
        isRetryingRef.current = true;

        const backoffDelay = Math.pow(2, retryCountRef.current) * 1000;
        retryCountRef.current += 1;

        console.warn(`Retrying in ${backoffDelay / 1000}s... (Attempt ${retryCountRef.current})`);

        setTimeout(() => {
          pollIssues();
        }, backoffDelay);
      } else {
        console.error("Max retries reached. Stopping retries.");
        isRetryingRef.current = false;
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (!isRetryingRef.current) {
        pollIssues();
      }
    }, pollingInterval);

    pollIssues();

    return () => clearInterval(intervalId);
  }, [pollingInterval]);

  return {
    isLoading
  };
};

export default usePollingForIssues;
