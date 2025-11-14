import React, { useEffect, useState } from 'react';
import BeforeAfterSlider from '../components/organisms/BeforeAfterSlider';
import LocalSeo from '../components/seo/LocalSeo';
import { GalleryItem } from '../types';
import { galleryApi } from '../api/services';

const GalleryPage: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const data = await galleryApi.getAll();
      setGallery(data);
    } catch (err) {
      console.error('Failed to load gallery:', err);
    }
  };

  return (
    <>
      <LocalSeo
        title="Project Gallery - Before & After Photos"
        description="View our portfolio of completed projects with before and after photos"
        path="/gallery"
      />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-secondary-900 mb-4">Project Gallery</h1>
        <p className="text-xl text-secondary-600 mb-12">
          Explore our completed projects and see the quality of our work
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {gallery.map((item) => (
            <BeforeAfterSlider key={item.id} galleryItem={item} />
          ))}
        </div>
      </div>
    </>
  );
};

export default GalleryPage;
