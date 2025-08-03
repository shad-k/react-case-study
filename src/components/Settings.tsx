/**
 * Settings component allows users to configure polling interval for issue updates.
 * Displays a form and a toast notification on save.
 */
import React, { useEffect, useState } from 'react';
import useAppStore from '../store/useAppStore';

const Settings: React.FC = () => {
  const pollingInterval = useAppStore((s) => s.pollingInterval);
  const setPollingInterval = useAppStore((s) => s.setPollingInterval);

  const [value, setValue] = useState(pollingInterval.toString());
  const [saved, setSaved] = useState(true);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if(pollingInterval.toString() !== value) {
      setSaved(false);
    }
  }
, [pollingInterval, value]);

  const handleSave = () => {
    const ms = parseInt(value, 10);
    if (!isNaN(ms) && ms > 0) {
      setPollingInterval(ms);
      setShowToast(true);
      setSaved(true);
      setTimeout(() => setShowToast(false), 2000);
    }
  };

  return (
    <div className="settings-container">
      <h1 className="settings-title">Settings</h1>

      <div className="settings-form">
        <label htmlFor="polling" className="settings-label">
          Polling Interval (ms)
        </label>
        <input
          id="polling"
          type="number"
          className="input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <button className="button settings-button" onClick={handleSave} disabled={saved}>
          Save
        </button>

        {showToast && <div className="toast success-toast">Saved!</div>}
      </div>
    </div>
  );
};

export default Settings;