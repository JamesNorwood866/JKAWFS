import React from 'react'
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";

export default function Photos({ folderName, urls }) {

    function altFromUrl(url, folderName) {
        const file = url.split("/").pop().split(".")[0];
        const readable = file.replace(/[-_]+/g, " ").replace(/\.[a-z0-9]+$/i, "");
        return `${folderName}: ${readable}`;
    }
    const items = urls.map((url) => {
        const alt = altFromUrl(url, folderName);
        return { original: url, thumbnail: url, originalAlt: alt, thumbnailAlt: alt };
    });

    const [shown, setshown] = React.useState(false); // Whether the details panel is open

    function showPhotos() {
        setshown(!shown)
    }

    return (
        <section className='w-full'>
            {/* <h2 className="text-4xl">{folderName}</h2> */}
            <div className="relative z-9 bg-white p-3 flex items-center justify-between border-2 border-black mb-2 rounded w-full">
                <h1 className="text-lg font-medium  border-karate">{folderName}</h1>
                <a className="cursor-pointer text-karate text-sm" onClick={() => showPhotos()}>
                    {shown ? "Hide Photos" : "Show Photos"}
                </a>
            </div>

            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${shown ? "max-h-[1000px] opacity-100 mt-2" : "max-h-0 opacity-0 mt-0"
                    }`}
            >
                <div className=" bg-slate-200 rounded p-8 mb-4">

                    <ImageGallery
                        items={items}
                        onSlide={(index) => console.log("Slid to", index)}
                    />
                </div>
            </div>
        </section>
    );
}