import { create } from "zustand"
import { createIssueSlice } from "./issueSlice"
import { IssueSlice, SettingsSlice } from "../types";
import { createSettingsSlice } from "./settingsSlice";

const useAppStore = create<IssueSlice & SettingsSlice>()((...a) => ({
  ...createIssueSlice(...a),
  ...createSettingsSlice(...a),
}))

export default useAppStore;