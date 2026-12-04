import { useState, useEffect } from 'react';
import { apiFetch } from './client';
import { resolveIcon } from '../utils/iconMap';
import { news as fallbackNews, type NewsItem } from '../data/news';
import { teachers as fallbackTeachers, type TeacherItem } from '../data/teachers';
import {
  leadership as fallbackLeadership,
  facilities as fallbackFacilities,
  schoolDocuments as fallbackDocuments,
  type LeaderItem,
  type FacilityItem,
  type SchoolDocument,
} from '../data/school';
import { galleryItems as fallbackGallery, type GalleryItem } from '../data/gallery';
import { Trophy, Monitor, FileText, Sparkles } from 'lucide-react';

interface ApiNews extends Omit<NewsItem, 'icon' | 'views'> {
  iconKey?: string;
  imageUrl?: string;
  views: number | string;
}

function mapNews(n: ApiNews): NewsItem & { imageUrl?: string } {
  return {
    ...n,
    icon: resolveIcon(n.iconKey, Trophy),
    views: String(n.views),
  };
}

export function useNewsList() {
  const [items, setItems] = useState<(NewsItem & { imageUrl?: string })[]>(fallbackNews);
  useEffect(() => {
    let active = true;
    apiFetch<ApiNews[]>('/api/news')
      .then(data => {
        if (active && Array.isArray(data) && data.length > 0) setItems(data.map(mapNews));
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);
  return items;
}

export function useNewsItem(id?: string) {
  const fallback = fallbackNews.find(n => String(n.id) === id) || null;
  const [item, setItem] = useState<(NewsItem & { imageUrl?: string }) | null>(fallback);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    apiFetch<ApiNews>(`/api/news/${id}`)
      .then(data => {
        if (active) {
          setItem(mapNews(data));
          setNotFound(false);
        }
      })
      .catch(() => {
        if (active && !fallback) setNotFound(true);
      });
    return () => { active = false; };
  }, [id, fallback]);

  return { item, notFound };
}

export function useTeachersList() {
  const [items, setItems] = useState<TeacherItem[]>(fallbackTeachers);
  useEffect(() => {
    let active = true;
    apiFetch<TeacherItem[]>('/api/teachers')
      .then(data => {
        if (active && Array.isArray(data) && data.length > 0) setItems(data);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);
  return items;
}

export function useTeacherItem(id?: string) {
  const fallback = fallbackTeachers.find(t => String(t.id) === id) || null;
  const [item, setItem] = useState<TeacherItem | null>(fallback);

  useEffect(() => {
    if (!id) return;
    let active = true;
    apiFetch<TeacherItem>(`/api/teachers/${id}`)
      .then(data => {
        if (active) setItem(data);
      })
      .catch(() => {});
    return () => { active = false; };
  }, [id]);

  return item;
}

interface ApiFacility extends Omit<FacilityItem, 'icon'> {
  iconKey?: string;
}
interface ApiDoc extends Omit<SchoolDocument, 'icon'> {
  fileUrl?: string;
}
interface ApiSchoolResponse {
  leadership: LeaderItem[];
  facilities: ApiFacility[];
  documents: ApiDoc[];
}

export function useSchoolData() {
  const [leadership, setLeadership] = useState<LeaderItem[]>(fallbackLeadership);
  const [facilities, setFacilities] = useState<FacilityItem[]>(fallbackFacilities);
  const [documents, setDocuments] = useState<(SchoolDocument & { fileUrl?: string })[]>(fallbackDocuments);

  useEffect(() => {
    let active = true;
    apiFetch<ApiSchoolResponse>('/api/school')
      .then(data => {
        if (!active) return;
        if (data.leadership?.length) setLeadership(data.leadership);
        if (data.facilities?.length) {
          setFacilities(
            data.facilities.map(f => ({
              ...f,
              icon: resolveIcon(f.iconKey, Monitor),
            }))
          );
        }
        if (data.documents?.length) {
          setDocuments(
            data.documents.map(d => ({
              ...d,
              icon: FileText,
            }))
          );
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  return { leadership, facilities, documents };
}

interface ApiGallery extends Omit<GalleryItem, 'icon'> {
  iconKey?: string;
  imageUrl?: string;
}

export function useGalleryList() {
  const [items, setItems] = useState<(GalleryItem & { imageUrl?: string })[]>(fallbackGallery);
  useEffect(() => {
    let active = true;
    apiFetch<ApiGallery[]>('/api/gallery')
      .then(data => {
        if (active && Array.isArray(data) && data.length > 0) {
          setItems(
            data.map(g => ({
              ...g,
              icon: resolveIcon(g.iconKey, Sparkles),
            }))
          );
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);
  return items;
}
