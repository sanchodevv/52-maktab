import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LogOut,
  Users,
  Mail,
  Newspaper,
  GraduationCap,
  Image as ImageIcon,
  Building2,
  Trash2,
  Upload,
  Plus,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { apiFetch, setAuthToken, uploadAdminFile } from '../../api/client';

interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface Stats {
  admissions: number;
  newAdmissions: number;
  inquiries: number;
  newInquiries: number;
  newsCount: number;
  teachersCount: number;
  galleryCount: number;
}

interface AdmissionRow {
  id: number;
  studentName: string;
  grade: string;
  parentName: string;
  phone: string;
  note: string;
  status: string;
  handledBy: string;
  createdAt: string;
}

interface InquiryRow {
  id: number;
  name: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  handledBy: string;
  createdAt: string;
}

interface NewsRow {
  id: number;
  cat: string;
  title: string;
  desc: string;
  date: string;
  views: number;
  imageUrl?: string;
}

interface TeacherRow {
  id: number;
  name: string;
  initials: string;
  photo: string;
  department: string;
  role: string;
  exp: string;
  category: string;
  certificates: { id: number; title: string; issuer: string; year: string; image: string }[];
}

interface LeaderRow {
  id: number;
  name: string;
  position: string;
  photo: string;
}

interface FacilityRow {
  id: number;
  title: string;
  count: string;
  photos: { id: number; url: string; caption: string }[];
}

interface GalleryRow {
  id: number;
  cat: string;
  title: string;
  date: string;
  imageUrl: string;
}

interface DocRow {
  id: number;
  code: string;
  title: string;
  fileUrl: string;
}

type TabId = 'admissions' | 'inquiries' | 'news' | 'teachers' | 'school' | 'media';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [tab, setTab] = useState<TabId>('admissions');
  const [toast, setToast] = useState('');
  const [stats, setStats] = useState<Stats | null>(null);

  const [admissions, setAdmissions] = useState<AdmissionRow[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [newsList, setNewsList] = useState<NewsRow[]>([]);
  const [teachers, setTeachers] = useState<TeacherRow[]>([]);
  const [leaders, setLeaders] = useState<LeaderRow[]>([]);
  const [facilities, setFacilities] = useState<FacilityRow[]>([]);
  const [gallery, setGallery] = useState<GalleryRow[]>([]);
  const [docs, setDocs] = useState<DocRow[]>([]);

  // Forms
  const [newsForm, setNewsForm] = useState({ cat: 'Olimpiada', title: '', desc: '', body: '', imageUrl: '' });
  const [teacherForm, setTeacherForm] = useState({
    name: '',
    initials: '',
    department: 'Aniq fanlar',
    role: '',
    exp: '',
    category: 'Oliy toifali pedagog',
    quote: '',
    bio: '',
    photo: '',
  });
  const [certForm, setCertForm] = useState({ teacherId: '', title: '', issuer: '', year: '2026', image: '' });
  const [roomPhotoForm, setRoomPhotoForm] = useState({ facilityId: '', caption: '', url: '' });
  const [galleryForm, setGalleryForm] = useState({ cat: 'Tadbirlar', title: '', date: 'Dekabr, 2026', desc: '', imageUrl: '' });

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadAll = useCallback(async () => {
    try {
      const [st, adm, inq, nws, tch, sch, gal] = await Promise.all([
        apiFetch<Stats>('/api/admin/stats', { auth: true }),
        apiFetch<AdmissionRow[]>('/api/admin/admissions', { auth: true }),
        apiFetch<InquiryRow[]>('/api/admin/inquiries', { auth: true }),
        apiFetch<NewsRow[]>('/api/news'),
        apiFetch<TeacherRow[]>('/api/teachers'),
        apiFetch<{ leadership: LeaderRow[]; facilities: FacilityRow[]; documents: DocRow[] }>('/api/school'),
        apiFetch<GalleryRow[]>('/api/gallery'),
      ]);
      setStats(st);
      setAdmissions(adm);
      setInquiries(inq);
      setNewsList(nws);
      setTeachers(tch);
      setLeaders(sch.leadership);
      setFacilities(sch.facilities);
      setDocs(sch.documents);
      setGallery(gal);
      if (tch.length > 0) setCertForm(f => (f.teacherId ? f : { ...f, teacherId: String(tch[0].id) }));
      if (sch.facilities.length > 0) {
        setRoomPhotoForm(f => (f.facilityId ? f : { ...f, facilityId: String(sch.facilities[0].id) }));
      }
    } catch {
      setAuthToken(null);
      navigate('/admin/login', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    apiFetch<{ admin: AdminUser }>('/api/auth/me', { auth: true })
      .then(res => {
        setAdmin(res.admin);
        loadAll();
      })
      .catch(() => {
        setAuthToken(null);
        navigate('/admin/login', { replace: true });
      });
  }, [navigate, loadAll]);

  const logout = () => {
    setAuthToken(null);
    navigate('/admin/login');
  };

  const updateAdmissionStatus = async (id: number, status: string) => {
    await apiFetch(`/api/admin/admissions/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ status }),
    });
    flash('Qabul arizasi holati yangilandi.');
    loadAll();
  };

  const deleteAdmission = async (id: number) => {
    await apiFetch(`/api/admin/admissions/${id}`, { method: 'DELETE', auth: true });
    flash("Ariza o'chirildi.");
    loadAll();
  };

  const updateInquiryStatus = async (id: number, status: string) => {
    await apiFetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ status }),
    });
    flash('Murojaat holati yangilandi.');
    loadAll();
  };

  const deleteInquiry = async (id: number) => {
    await apiFetch(`/api/admin/inquiries/${id}`, { method: 'DELETE', auth: true });
    flash("Murojaat o'chirildi.");
    loadAll();
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, onDone: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await uploadAdminFile(file);
      onDone(res.url);
      flash('Fayl yuklandi!');
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Fayl yuklashda xato');
    }
  };

  const submitNews = async (e: React.FormEvent) => {
    e.preventDefault();
    const paragraphs = newsForm.body
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);
    await apiFetch('/api/admin/news', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({
        cat: newsForm.cat,
        title: newsForm.title,
        desc: newsForm.desc,
        content: paragraphs.length ? paragraphs : [newsForm.desc],
        imageUrl: newsForm.imageUrl,
        date: new Date().toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' }),
      }),
    });
    setNewsForm({ cat: 'Olimpiada', title: '', desc: '', body: '', imageUrl: '' });
    flash("Yangilik qo'shildi!");
    loadAll();
  };

  const deleteNews = async (id: number) => {
    await apiFetch(`/api/admin/news/${id}`, { method: 'DELETE', auth: true });
    flash("Yangilik o'chirildi.");
    loadAll();
  };

  const submitTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/admin/teachers', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({
        ...teacherForm,
        subjectSlugs: [],
        awards: [teacherForm.category],
      }),
    });
    setTeacherForm({
      name: '',
      initials: '',
      department: 'Aniq fanlar',
      role: '',
      exp: '',
      category: 'Oliy toifali pedagog',
      quote: '',
      bio: '',
      photo: '',
    });
    flash("Yangi pedagog qo'shildi!");
    loadAll();
  };

  const updateTeacherPhoto = async (id: number, photo: string) => {
    await apiFetch(`/api/admin/teachers/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ photo }),
    });
    flash('Pedagog surati saqlandi!');
    loadAll();
  };

  const deleteTeacher = async (id: number) => {
    await apiFetch(`/api/admin/teachers/${id}`, { method: 'DELETE', auth: true });
    flash("Pedagog o'chirildi.");
    loadAll();
  };

  const submitCert = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch(`/api/admin/teachers/${certForm.teacherId}/certificates`, {
      method: 'POST',
      auth: true,
      body: JSON.stringify({
        title: certForm.title,
        issuer: certForm.issuer,
        year: certForm.year,
        image: certForm.image,
      }),
    });
    setCertForm(f => ({ ...f, title: '', issuer: '', image: '' }));
    flash("Sertifikat qo'shildi!");
    loadAll();
  };

  const deleteCert = async (id: number) => {
    await apiFetch(`/api/admin/certificates/${id}`, { method: 'DELETE', auth: true });
    flash("Sertifikat o'chirildi.");
    loadAll();
  };

  const updateLeaderPhoto = async (id: number, photo: string) => {
    await apiFetch(`/api/admin/leaders/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ photo }),
    });
    flash('Rahbar surati yangilandi!');
    loadAll();
  };

  const submitRoomPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomPhotoForm.url) {
      flash('Avval rasm yuklang.');
      return;
    }
    await apiFetch(`/api/admin/facilities/${roomPhotoForm.facilityId}/photos`, {
      method: 'POST',
      auth: true,
      body: JSON.stringify({ url: roomPhotoForm.url, caption: roomPhotoForm.caption }),
    });
    setRoomPhotoForm(f => ({ ...f, caption: '', url: '' }));
    flash("Xona surati qo'shildi!");
    loadAll();
  };

  const deleteRoomPhoto = async (id: number) => {
    await apiFetch(`/api/admin/facility-photos/${id}`, { method: 'DELETE', auth: true });
    flash("Xona surati o'chirildi.");
    loadAll();
  };

  const submitGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/admin/gallery', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(galleryForm),
    });
    setGalleryForm({ cat: 'Tadbirlar', title: '', date: 'Dekabr, 2026', desc: '', imageUrl: '' });
    flash("Galereya elementi qo'shildi!");
    loadAll();
  };

  const deleteGallery = async (id: number) => {
    await apiFetch(`/api/admin/gallery/${id}`, { method: 'DELETE', auth: true });
    flash("Galereyadan o'chirildi.");
    loadAll();
  };

  const updateDocFile = async (id: number, fileUrl: string) => {
    await apiFetch(`/api/admin/documents/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ fileUrl }),
    });
    flash('Hujjat fayli biriktirildi!');
    loadAll();
  };

  if (!admin) return null;

  return (
    <section className="admin-page">
      <div className="admin-topbar">
        <div className="container admin-topbar__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div className="nav__logo-num">52</div>
            <div>
              <strong style={{ color: 'var(--cream)', display: 'block', fontSize: 16 }}>
                52-Maktab Admin Paneli
              </strong>
              <span style={{ color: 'rgba(246,243,236,0.6)', fontSize: 12.5 }}>
                {admin.name} · {admin.email}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-outline-cream" style={{ padding: '10px 18px', fontSize: 13 }}>
              <ExternalLink size={14} /> Saytni ochish
            </Link>
            <button type="button" className="btn btn-gold" style={{ padding: '10px 18px', fontSize: 13 }} onClick={logout}>
              <LogOut size={14} /> Chiqish
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 36, paddingBottom: 80 }}>
        {toast && (
          <div className="admin-toast" role="status">
            <CheckCircle2 size={16} /> {toast}
          </div>
        )}

        {stats && (
          <div className="admin-stats">
            <div className="admin-stat-card">
              <span>Qabul arizalari</span>
              <strong>{stats.admissions}</strong>
              <small>Yangi: {stats.newAdmissions}</small>
            </div>
            <div className="admin-stat-card">
              <span>Aloqa xabarlari</span>
              <strong>{stats.inquiries}</strong>
              <small>Yangi: {stats.newInquiries}</small>
            </div>
            <div className="admin-stat-card">
              <span>Yangiliklar</span>
              <strong>{stats.newsCount}</strong>
              <small>Jami nashrlar</small>
            </div>
            <div className="admin-stat-card">
              <span>Pedagoglar / Galereya</span>
              <strong>{stats.teachersCount} / {stats.galleryCount}</strong>
              <small>Faol yozuvlar</small>
            </div>
          </div>
        )}

        <div className="admin-tabs">
          {[
            { id: 'admissions', label: 'Qabul arizalari', icon: GraduationCap },
            { id: 'inquiries',  label: 'Aloqa xabarlari', icon: Mail },
            { id: 'news',       label: 'Yangiliklar',     icon: Newspaper },
            { id: 'teachers',   label: 'Pedagoglar va Sertifikatlar', icon: Users },
            { id: 'school',     label: 'Maʼmuriyat va Xonalar', icon: Building2 },
            { id: 'media',      label: 'Galereya va Hujjatlar', icon: ImageIcon },
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                className={`admin-tab ${tab === t.id ? 'admin-tab--active' : ''}`}
                onClick={() => setTab(t.id as TabId)}
              >
                <Icon size={15} /> {t.label}
              </button>
            );
          })}
        </div>

        {/* 1. Admissions */}
        {tab === 'admissions' && (
          <div className="admin-panel">
            <h2 className="admin-panel__title">Qabul arizalari ({admissions.length})</h2>
            <div className="admin-list">
              {admissions.map(a => (
                <div key={a.id} className="admin-row">
                  <div className="admin-row__main">
                    <strong>#{a.id} · {a.studentName} ({a.grade})</strong>
                    <span>Ota-ona: {a.parentName} · Tel: {a.phone}</span>
                    {a.note && <small>Izoh: {a.note}</small>}
                  </div>
                  <div className="admin-row__actions">
                    <select value={a.status} onChange={e => updateAdmissionStatus(a.id, e.target.value)}>
                      <option value="new">Yangi</option>
                      <option value="contacted">Bog'lanildi</option>
                      <option value="accepted">Qabul qilindi</option>
                      <option value="rejected">Rad etildi</option>
                    </select>
                    <button type="button" className="admin-del" onClick={() => deleteAdmission(a.id)} aria-label="O'chirish">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {admissions.length === 0 && <p className="modal-body">Hozircha qabul arizalari yo'q.</p>}
            </div>
          </div>
        )}

        {/* 2. Inquiries */}
        {tab === 'inquiries' && (
          <div className="admin-panel">
            <h2 className="admin-panel__title">Aloqa xabarlari ({inquiries.length})</h2>
            <div className="admin-list">
              {inquiries.map(i => (
                <div key={i.id} className="admin-row">
                  <div className="admin-row__main">
                    <strong>#{i.id} · {i.name} · {i.subject}</strong>
                    <span>Tel: {i.phone}</span>
                    <small>{i.message}</small>
                  </div>
                  <div className="admin-row__actions">
                    <select value={i.status} onChange={e => updateInquiryStatus(i.id, e.target.value)}>
                      <option value="new">Yangi</option>
                      <option value="replied">Javob berildi</option>
                      <option value="closed">Yopildi</option>
                    </select>
                    <button type="button" className="admin-del" onClick={() => deleteInquiry(i.id)} aria-label="O'chirish">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {inquiries.length === 0 && <p className="modal-body">Hozircha aloqa xabarlari yo'q.</p>}
            </div>
          </div>
        )}

        {/* 3. News */}
        {tab === 'news' && (
          <div className="admin-split">
            <form className="admin-panel contact__form" onSubmit={submitNews}>
              <h2 className="admin-panel__title">Yangi yangilik qo'shish</h2>
              <div className="contact__field">
                <label>Kategoriya</label>
                <select value={newsForm.cat} onChange={e => setNewsForm({ ...newsForm, cat: e.target.value })}>
                  <option value="Olimpiada">Olimpiada</option>
                  <option value="Innovatsiya">Innovatsiya</option>
                  <option value="Infratuzilma">Infratuzilma</option>
                  <option value="Sport">Sport</option>
                  <option value="Madaniyat">Madaniyat</option>
                  <option value="E'lon">E'lon</option>
                </select>
              </div>
              <div className="contact__field">
                <label>Sarlavha</label>
                <input value={newsForm.title} onChange={e => setNewsForm({ ...newsForm, title: e.target.value })} required />
              </div>
              <div className="contact__field">
                <label>Qisqa tavsif</label>
                <input value={newsForm.desc} onChange={e => setNewsForm({ ...newsForm, desc: e.target.value })} required />
              </div>
              <div className="contact__field">
                <label>To'liq matn (har bir xatboshi yangi qatordan)</label>
                <textarea rows={4} value={newsForm.body} onChange={e => setNewsForm({ ...newsForm, body: e.target.value })} required />
              </div>
              <div className="contact__field">
                <label>Muqova rasmi (ixtiyoriy)</label>
                <label className="admin-upload">
                  <Upload size={15} /> {newsForm.imageUrl ? 'Rasm yuklandi' : 'Rasm tanlash'}
                  <input type="file" accept="image/*" hidden onChange={e => handleUpload(e, url => setNewsForm(f => ({ ...f, imageUrl: url })))} />
                </label>
              </div>
              <button type="submit" className="btn btn-gold"><Plus size={16} /> Nashr qilish</button>
            </form>

            <div className="admin-panel">
              <h2 className="admin-panel__title">Mavjud yangiliklar ({newsList.length})</h2>
              <div className="admin-list">
                {newsList.map(n => (
                  <div key={n.id} className="admin-row">
                    <div className="admin-row__main">
                      <strong>{n.title}</strong>
                      <span>{n.cat} · {n.date} · {n.views} ko'rish</span>
                    </div>
                    <button type="button" className="admin-del" onClick={() => deleteNews(n.id)} aria-label="O'chirish">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. Teachers & Certificates */}
        {tab === 'teachers' && (
          <div className="admin-stack">
            <div className="admin-split">
              <form className="admin-panel contact__form" onSubmit={submitTeacher}>
                <h2 className="admin-panel__title">Pedagog qo'shish</h2>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label>F.I.Sh</label>
                    <input value={teacherForm.name} onChange={e => setTeacherForm({ ...teacherForm, name: e.target.value })} required />
                  </div>
                  <div className="contact__field">
                    <label>Initsial (DY)</label>
                    <input maxLength={3} value={teacherForm.initials} onChange={e => setTeacherForm({ ...teacherForm, initials: e.target.value })} required />
                  </div>
                </div>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label>Kafedra</label>
                    <select value={teacherForm.department} onChange={e => setTeacherForm({ ...teacherForm, department: e.target.value })}>
                      <option value="Aniq fanlar">Aniq fanlar</option>
                      <option value="IT va Texnologiya">IT va Texnologiya</option>
                      <option value="Tillar">Tillar</option>
                      <option value="Tabiiy fanlar">Tabiiy fanlar</option>
                      <option value="Gumanitar">Gumanitar</option>
                      <option value="Sport va San'at">Sport va San'at</option>
                    </select>
                  </div>
                  <div className="contact__field">
                    <label>Tajriba (masalan: 12 yil)</label>
                    <input value={teacherForm.exp} onChange={e => setTeacherForm({ ...teacherForm, exp: e.target.value })} required />
                  </div>
                </div>
                <div className="contact__field">
                  <label>Lavozim / Fan</label>
                  <input value={teacherForm.role} onChange={e => setTeacherForm({ ...teacherForm, role: e.target.value })} required />
                </div>
                <div className="contact__field">
                  <label>Shior / Iqtibos</label>
                  <input value={teacherForm.quote} onChange={e => setTeacherForm({ ...teacherForm, quote: e.target.value })} required />
                </div>
                <div className="contact__field">
                  <label>Tarjimai hol</label>
                  <textarea rows={2} value={teacherForm.bio} onChange={e => setTeacherForm({ ...teacherForm, bio: e.target.value })} required />
                </div>
                <label className="admin-upload">
                  <Upload size={15} /> {teacherForm.photo ? 'Surat yuklandi' : 'Portret surat yuklash'}
                  <input type="file" accept="image/*" hidden onChange={e => handleUpload(e, url => setTeacherForm(f => ({ ...f, photo: url })))} />
                </label>
                <button type="submit" className="btn btn-gold"><Plus size={16} /> Pedagog qo'shish</button>
              </form>

              <form className="admin-panel contact__form" onSubmit={submitCert}>
                <h2 className="admin-panel__title">Pedagogga sertifikat biriktirish</h2>
                <div className="contact__field">
                  <label>Pedagogni tanlang</label>
                  <select value={certForm.teacherId} onChange={e => setCertForm({ ...certForm, teacherId: e.target.value })}>
                    {teachers.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div className="contact__field">
                  <label>Sertifikat nomi</label>
                  <input value={certForm.title} onChange={e => setCertForm({ ...certForm, title: e.target.value })} required />
                </div>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label>Bergan tashkilot</label>
                    <input value={certForm.issuer} onChange={e => setCertForm({ ...certForm, issuer: e.target.value })} required />
                  </div>
                  <div className="contact__field">
                    <label>Yili</label>
                    <input value={certForm.year} onChange={e => setCertForm({ ...certForm, year: e.target.value })} required />
                  </div>
                </div>
                <label className="admin-upload">
                  <Upload size={15} /> {certForm.image ? 'Sertifikat rasmi yuklandi' : 'Sertifikat rasmini yuklash'}
                  <input type="file" accept="image/*" hidden onChange={e => handleUpload(e, url => setCertForm(f => ({ ...f, image: url })))} />
                </label>
                <button type="submit" className="btn btn-gold"><Plus size={16} /> Sertifikat qo'shish</button>
              </form>
            </div>

            <div className="admin-panel">
              <h2 className="admin-panel__title">Pedagoglar ro'yxati ({teachers.length})</h2>
              <div className="admin-list">
                {teachers.map(t => (
                  <div key={t.id} className="admin-row">
                    <div className="admin-row__main">
                      <strong>{t.name} · {t.department}</strong>
                      <span>{t.role} · Sertifikatlar: {t.certificates.length}</span>
                      {t.certificates.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                          {t.certificates.map(c => (
                            <button key={c.id} type="button" className="modal-chip" onClick={() => deleteCert(c.id)} title="Sertifikatni o'chirish">
                              {c.title} ×
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="admin-row__actions">
                      <label className="admin-upload admin-upload--sm">
                        <Upload size={13} /> {t.photo ? 'Suratni almashtirish' : 'Surat yuklash'}
                        <input type="file" accept="image/*" hidden onChange={e => handleUpload(e, url => updateTeacherPhoto(t.id, url))} />
                      </label>
                      <button type="button" className="admin-del" onClick={() => deleteTeacher(t.id)} aria-label="O'chirish">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. Leadership & Facilities */}
        {tab === 'school' && (
          <div className="admin-split">
            <div className="admin-panel">
              <h2 className="admin-panel__title">Rahbariyat suratlari</h2>
              <div className="admin-list">
                {leaders.map(l => (
                  <div key={l.id} className="admin-row">
                    <div className="admin-row__main">
                      <strong>{l.name}</strong>
                      <span>{l.position}</span>
                    </div>
                    <label className="admin-upload admin-upload--sm">
                      <Upload size={13} /> {l.photo ? 'Almashtirish' : 'Surat yuklash'}
                      <input type="file" accept="image/*" hidden onChange={e => handleUpload(e, url => updateLeaderPhoto(l.id, url))} />
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-panel">
              <h2 className="admin-panel__title">Infratuzilma xonalari suratlari</h2>
              <form className="contact__form" style={{ marginBottom: 24 }} onSubmit={submitRoomPhoto}>
                <div className="contact__field">
                  <label>Xona / bo'lim</label>
                  <select value={roomPhotoForm.facilityId} onChange={e => setRoomPhotoForm({ ...roomPhotoForm, facilityId: e.target.value })}>
                    {facilities.map(f => (
                      <option key={f.id} value={f.id}>{f.title}</option>
                    ))}
                  </select>
                </div>
                <div className="contact__field">
                  <label>Rasm tavsifi</label>
                  <input value={roomPhotoForm.caption} onChange={e => setRoomPhotoForm({ ...roomPhotoForm, caption: e.target.value })} required />
                </div>
                <label className="admin-upload">
                  <Upload size={15} /> {roomPhotoForm.url ? 'Rasm yuklandi' : 'Xona rasmini tanlash'}
                  <input type="file" accept="image/*" hidden onChange={e => handleUpload(e, url => setRoomPhotoForm(f => ({ ...f, url })))} />
                </label>
                <button type="submit" className="btn btn-gold"><Plus size={16} /> Xonaga rasm qo'shish</button>
              </form>

              <div className="admin-list">
                {facilities.map(f => (
                  <div key={f.id} className="admin-row">
                    <div className="admin-row__main">
                      <strong>{f.title}</strong>
                      <span>{f.photos.length} ta rasm joyi</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                        {f.photos.map(p => (
                          <button key={p.id} type="button" className="modal-chip" onClick={() => deleteRoomPhoto(p.id)} title="O'chirish">
                            {p.url ? '📷 ' : ''}{p.caption} ×
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 6. Gallery & Documents */}
        {tab === 'media' && (
          <div className="admin-split">
            <div className="admin-panel">
              <h2 className="admin-panel__title">Galereyaga rasm qo'shish</h2>
              <form className="contact__form" style={{ marginBottom: 24 }} onSubmit={submitGallery}>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label>Kategoriya</label>
                    <select value={galleryForm.cat} onChange={e => setGalleryForm({ ...galleryForm, cat: e.target.value })}>
                      <option value="Olimpiadalar">Olimpiadalar</option>
                      <option value="Sport">Sport</option>
                      <option value="Tadbirlar">Tadbirlar</option>
                      <option value="Laboratoriya">Laboratoriya</option>
                    </select>
                  </div>
                  <div className="contact__field">
                    <label>Sana</label>
                    <input value={galleryForm.date} onChange={e => setGalleryForm({ ...galleryForm, date: e.target.value })} required />
                  </div>
                </div>
                <div className="contact__field">
                  <label>Sarlavha</label>
                  <input value={galleryForm.title} onChange={e => setGalleryForm({ ...galleryForm, title: e.target.value })} required />
                </div>
                <div className="contact__field">
                  <label>Izoh</label>
                  <input value={galleryForm.desc} onChange={e => setGalleryForm({ ...galleryForm, desc: e.target.value })} required />
                </div>
                <label className="admin-upload">
                  <Upload size={15} /> {galleryForm.imageUrl ? 'Rasm yuklandi' : 'Galereya rasmini tanlash'}
                  <input type="file" accept="image/*" hidden onChange={e => handleUpload(e, url => setGalleryForm(f => ({ ...f, imageUrl: url })))} />
                </label>
                <button type="submit" className="btn btn-gold"><Plus size={16} /> Galereyaga qo'shish</button>
              </form>

              <div className="admin-list">
                {gallery.map(g => (
                  <div key={g.id} className="admin-row">
                    <div className="admin-row__main">
                      <strong>{g.title}</strong>
                      <span>{g.cat} · {g.date}</span>
                    </div>
                    <button type="button" className="admin-del" onClick={() => deleteGallery(g.id)} aria-label="O'chirish">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-panel">
              <h2 className="admin-panel__title">Me'yoriy hujjatlar (PDF)</h2>
              <div className="admin-list">
                {docs.map(d => (
                  <div key={d.id} className="admin-row">
                    <div className="admin-row__main">
                      <strong>{d.title}</strong>
                      <span>{d.code} · {d.fileUrl ? 'PDF biriktirilgan' : 'PDF yuklanmagan'}</span>
                    </div>
                    <label className="admin-upload admin-upload--sm">
                      <Upload size={13} /> {d.fileUrl ? 'PDF yangilash' : 'PDF yuklash'}
                      <input type="file" accept="application/pdf" hidden onChange={e => handleUpload(e, url => updateDocFile(d.id, url))} />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
