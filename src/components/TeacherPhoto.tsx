import { User } from 'lucide-react';

interface TeacherPhotoProps {
  photo?: string;
  initials: string;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'card' | 'hero';
}

export default function TeacherPhoto({ photo, initials, name, size = 'md' }: TeacherPhotoProps) {
  const iconSize =
    size === 'hero'
      ? 88
      : size === 'card' || size === 'xl'
        ? 52
        : size === 'lg'
          ? 40
          : size === 'sm'
            ? 20
            : 28;

  return (
    <div className={`teacher-photo teacher-photo--${size}`}>
      {photo ? (
        <img src={photo} alt={name} className="teacher-photo__img" loading="lazy" />
      ) : (
        <div className="teacher-photo__placeholder" aria-label={`${name} surati uchun joy`}>
          <User className="teacher-photo__silhouette" size={iconSize} strokeWidth={1.3} />
          <span className="teacher-photo__initials">{initials}</span>
          {size === 'hero' && (
            <span className="teacher-photo__caption">Pedagog portreti uchun joy</span>
          )}
        </div>
      )}
    </div>
  );
}
