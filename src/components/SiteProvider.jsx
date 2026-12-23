import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { schoolInfo as defaultSchoolInfo } from '../data/schoolData';
import { getSchoolProfile } from '../services/schoolService';
import { DATA_UPDATED_EVENT, STORAGE_KEYS } from '../services/storageClient';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [siteInfo, setSiteInfo] = useState(defaultSchoolInfo);

  const refreshSiteInfo = useCallback(async () => {
    try {
      const data = await getSchoolProfile();
      if (data) setSiteInfo(data);
    } catch {
      // Gunakan fallback bawaan jika gagal memuat
    }
  }, []);

  useEffect(() => {
    refreshSiteInfo();
  }, [refreshSiteInfo]);

  useEffect(() => {
    function handleUpdate(event) {
      if (event.detail?.key === STORAGE_KEYS.SCHOOL_PROFILE) {
        refreshSiteInfo();
      }
    }
    window.addEventListener(DATA_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(DATA_UPDATED_EVENT, handleUpdate);
  }, [refreshSiteInfo]);

  return (
    <SiteContext.Provider value={{ siteInfo, refreshSiteInfo }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite harus digunakan di dalam SiteProvider.');
  }
  return context;
}
