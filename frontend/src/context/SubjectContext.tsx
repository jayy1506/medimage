"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { DEFAULT_SUBJECT_ID, SUBJECT_CATALOG, SubjectInfo, getSubjectById } from "@/data/subjects";

interface SubjectContextType {
  activeSubjectId: string;
  activeSubject: SubjectInfo;
  authorizedSubjects: SubjectInfo[];
  setActiveSubjectId: (subjectId: string) => void;
  isLoadingSubjects: boolean;
}

const SubjectContext = createContext<SubjectContextType>({
  activeSubjectId: DEFAULT_SUBJECT_ID,
  activeSubject: SUBJECT_CATALOG[0],
  authorizedSubjects: [SUBJECT_CATALOG[0]],
  setActiveSubjectId: () => {},
  isLoadingSubjects: false,
});

export function SubjectProvider({ children }: { children: React.ReactNode }) {
  const { profile, token, role } = useAuth();
  const [authorizedSubjects, setAuthorizedSubjects] = useState<SubjectInfo[]>([SUBJECT_CATALOG[0]]);
  const [activeSubjectId, setActiveSubjectIdState] = useState<string>(DEFAULT_SUBJECT_ID);
  const [isLoadingSubjects, setIsLoadingSubjects] = useState<boolean>(false);

  // Sync authorized subjects from backend when authenticated; preserve MTIP fallback
  useEffect(() => {
    let cancelled = false;
    const loadSubjects = async () => {
      if (!profile && !token) {
        setAuthorizedSubjects([SUBJECT_CATALOG[0]]);
        setActiveSubjectIdState(DEFAULT_SUBJECT_ID);
        return;
      }

      // Admin & faculty default to all catalog subjects locally if backend is unreachable
      const roleFallback: SubjectInfo[] =
        role === "admin" || role === "faculty" ? SUBJECT_CATALOG : [SUBJECT_CATALOG[0]];

      if (!token || token.startsWith("master-admin") || token.startsWith("user-roster")) {
        setAuthorizedSubjects(role === "admin" || role === "faculty" ? SUBJECT_CATALOG : SUBJECT_CATALOG);
        return;
      }

      setIsLoadingSubjects(true);
      try {
        const res = await fetch("/api/v1/subjects", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!cancelled && res.ok) {
          const data: SubjectInfo[] = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setAuthorizedSubjects(data);
            setActiveSubjectIdState((prev) =>
              data.some((s) => s.id === prev) ? prev : data[0].id
            );
            setIsLoadingSubjects(false);
            return;
          }
        }
      } catch {
        // Offline / fallback
      }
      if (!cancelled) {
        setAuthorizedSubjects(roleFallback);
        setIsLoadingSubjects(false);
      }
    };

    loadSubjects();
    return () => {
      cancelled = true;
    };
  }, [profile, token, role]);

  // Restore active subject from sessionStorage if authorized
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = sessionStorage.getItem("gyaanlab_active_subject");
    if (saved && authorizedSubjects.some((s) => s.id === saved)) {
      setActiveSubjectIdState(saved);
    }
  }, [authorizedSubjects]);

  const setActiveSubjectId = useCallback(
    (subjectId: string) => {
      if (!authorizedSubjects.some((s) => s.id === subjectId)) {
        return;
      }
      setActiveSubjectIdState(subjectId);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("gyaanlab_active_subject", subjectId);
      }
    },
    [authorizedSubjects]
  );

  const activeSubject = useMemo(() => getSubjectById(activeSubjectId), [activeSubjectId]);

  return (
    <SubjectContext.Provider
      value={{
        activeSubjectId,
        activeSubject,
        authorizedSubjects,
        setActiveSubjectId,
        isLoadingSubjects,
      }}
    >
      {children}
    </SubjectContext.Provider>
  );
}

export function useSubject() {
  return useContext(SubjectContext);
}
