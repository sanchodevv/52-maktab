import PageHeader from '../components/PageHeader';
import Gallery from '../components/Gallery';

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Fotolavhalar"
        title="Maktab hayotidan"
        accent="galereya"
        description="Olimpiadalar, sport musobaqalari, laboratoriya mashg'ulotlari va madaniy tadbirlarimizdan eng sara lahzalar."
        crumb="Galereya"
      />
      <Gallery />
    </>
  );
}
