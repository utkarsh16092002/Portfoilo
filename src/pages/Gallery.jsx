
import { useState } from "react";
import { motion } from "framer-motion";

import monago from "../assets/monago.png";
import wachterwerk from "../assets/wachterwerk.png";
import nova from "../assets/nova.png";

const galleryProjects = [
  { title: "MONAGO", image: monago },
  { title: "WächterWerk80", image: wachterwerk },
  { title: "NOVA", image: nova },
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <main className="gallery-page">
      <section className="gallery-hero">
        <p>MY DESIGN SHOWCASE</p>
        <h1>Website <span>Gallery</span></h1>
        <p className="gallery-intro">
          Exploring creativity through modern website designs.
        </p>
      </section>

      <section className="gallery-grid">
        {galleryProjects.map((project, index) => (
          <motion.article
            className="gallery-card"
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <div
              className="gallery-image"
              onClick={() => setSelectedImage(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") setSelectedImage(project);
              }}
            >
              <img src={project.image} alt={project.title} />
            </div>

            <div className="gallery-card-info">
              <h2>{project.title}</h2>
            </div>
          </motion.article>
        ))}
      </section>

      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            ×
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}

export default Gallery;
