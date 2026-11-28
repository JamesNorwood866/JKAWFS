import { useRef } from "react";
import Photos from "../Photos.jsx";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";


const files = import.meta.glob('/src/assets/galleryPhotos/*/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

// { Event1: [url, url, ...], Event2: [...], ... }
const grouped = {};
for (const [path, url] of Object.entries(files)) {
  const folder = path.split('/')[4];
  (grouped[folder] ??= []).push(url);
}

export default function Gallery() {


  const galleryList = Object.entries(grouped)
    .sort(([a], [b]) => b.localeCompare(a))   // newest first
    .map(([folder, urls]) => (
      <Photos key={folder} folderName={folder} urls={urls} />
    ));


  return (
    <>
      <section className="gallery">

        <div className="md:w-2/3 mx-2 md:mx-auto mt-8 mb-8">

          <div className="my-4 text-sm">
            <h3 className="text-4xl mb-4">Event Photos</h3>
            <p className="pt-2">
              Enjoy all of the latest photos from the latest JKAWFS events, courses, competitions and gradings!
            </p>
            <p className="pt-2">
              If you have any photos you would like to see on here, please feel free to send them to photo.submit@jkawfs.co.uk
            </p>

          </div>
          <div className="mt-4 py-4 md:px-32 flex flex-col gap-4 w-full items-center bg-white rounded">
            {galleryList}
          </div>
        </div>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
      </section>
    </>
  );
}