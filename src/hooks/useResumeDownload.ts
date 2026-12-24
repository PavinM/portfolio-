import { useCallback, useState } from 'react';
import { SITE_INFO } from '../data/portfolio';

export function useResumeDownload() {
  const [checking, setChecking] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  const handleDownloadResume = useCallback(async () => {
    setChecking(true);
    try {
      const response = await fetch(SITE_INFO.resumePath, {
        method: 'HEAD',
        cache: 'no-store',
      });
      const contentType = response.headers.get('content-type') ?? '';
      const isPdf =
        response.ok &&
        (contentType.toLowerCase().includes('application/pdf') ||
          contentType.toLowerCase().includes('application/octet-stream'));

      if (isPdf) {
        const link = document.createElement('a');
        link.href = SITE_INFO.resumePath;
        link.download = SITE_INFO.resumeDownloadName;
        link.rel = 'noopener';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setNoticeOpen(true);
      }
    } catch {
      setNoticeOpen(true);
    } finally {
      setChecking(false);
    }
  }, []);

  const closeNotice = useCallback(() => setNoticeOpen(false), []);

  return {
    checking,
    noticeOpen,
    handleDownloadResume,
    closeNotice,
  };
}
