/**
 * Custom React hook for polling issues from the server at a configurable interval.
 * Handles exponential backoff on errors and updates Zustand store with latest issues.
 * Returns loading state for UI feedback.
 */
import { useEffect, useRef, useState } from "react";
import { Issue } from "../types";
import { mockFetchIssues } from "../utils/api";
import useAppStore from "../store/useAppStore";

const MAX_RETRIES = 5;

/**
 * usePollingForIssues hook: polls for issues, updates store, and manages retries.
 * @returns { isLoading: boolean }
 */
const usePollingForIssues = () => {
  const [isLoading, setIsLoading] = useState(false);
  const retryCountRef = useRef(0);
  const isRetryingRef = useRef(false);

  const setIssues = useAppStore((s) => s.setIssues);
  const pollingInterval = useAppStore((s) => s.pollingInterval);
  const setLastSync = useAppStore((s) => s.setLastSync);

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
