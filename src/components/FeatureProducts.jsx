import React from "react";
import featurep1 from "../assets/feature-p-1.png";
import featurep1s from "../assets/featurep1s.png";
import featurep2 from "../assets/feature-p-2.png";
import featurep2s from "../assets/featurep2s.png";
import featurep3 from "../assets/feature-p-3.png"; 
import featurep3s from "../assets/featurep3s.png";

import featurep4 from "../assets/feature-p-4.png"; 
import featurep4s from "../assets/featurep4s.png";


const FeatureProducts = () => {
  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8">
      <h2 className="heading text-center text-3xl sm:text-4xl font-semibold my-8">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {/* Box 1 */}
        <div className="aspect-square p-6 flex flex-col items-center justify-center gap-2 "> 

<figure class="group relative overflow-hidden rounded-xl cursor-pointer shadow-lg hover:shadow-green-900" tabindex="0">
  {/* <!-- Primary image (SEO-friendly alt text) --> */}
  <img 
    src={featurep1} 
    alt="Handmade pastel pink crochet blanket folded on a chair" 
    loading="lazy" decoding="async"
    class="w-70 h-auto transition-opacity duration-300 ease-in-out group-hover:opacity-0 group-focus:opacity-0"
  />

  {/* <!-- Hover image --> */}
  <img 
    src={featurep1s} 
    alt=""
    aria-hidden="true"
    width="1200" height="800"
    loading="lazy" decoding="async"
    class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-focus:opacity-100"
  />

  {/* <!-- Caption (optional) --> */}
  <figcaption class="sr-only">
    Cozy crochet pieces — handmade with love.
  </figcaption>
</figure>
          <h3 className="text-lg sm:text-xl text-center">Red Cardigan</h3>
          <button className="rounded-md px-4 py-2 shadow-md text-xs mt-2 hover:scale-105 transition-all duration-300 ease-in-out cta-btn">
            ADD TO CART
          </button>
        
        </div>

        {/* Box 2 */}
        <div className="aspect-square p-6 flex flex-col items-center justify-center gap-2 "> 

<figure class="group relative overflow-hidden rounded-xl cursor-pointer  shadow-lg hover:shadow-red-300" tabindex="0">
  {/* <!-- Primary image (SEO-friendly alt text) --> */}
  <img 
    src={featurep2} 
    alt="Handmade pastel pink crochet blanket folded on a chair" 
    loading="lazy" decoding="async"
    class="w-70 h-auto transition-opacity duration-300 ease-in-out group-hover:opacity-0 group-focus:opacity-0"
  />

  {/* <!-- Hover image --> */}
  <img 
    src={featurep2s} 
    alt=""
    aria-hidden="true"
    width="1200" height="800"
    loading="lazy" decoding="async"
    class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-focus:opacity-100"
  />

  {/* <!-- Caption (optional) --> */}
  <figcaption class="sr-only">
    Cozy crochet pieces — handmade with love.
  </figcaption>
</figure>
          <h3 className="text-lg sm:text-xl text-center">Garden Cardigan</h3>
          <button className="rounded-md px-4 py-2 shadow-md text-xs mt-2 hover:scale-105 transition-all duration-300 ease-in-out cta-btn">
            ADD TO CART
          </button>
        
        </div>

        {/* Box 3 */}
        <div className="aspect-square p-6 flex flex-col items-center justify-center gap-2 "> 

<figure class="group relative overflow-hidden rounded-xl cursor-pointer   shadow-lg hover:shadow-yellow-700" tabindex="0">
  {/* <!-- Primary image (SEO-friendly alt text) --> */}
  <img 
    src={featurep3} 
    alt="Handmade pastel pink crochet blanket folded on a chair" 
    loading="lazy" decoding="async"
    class="w-70 h-auto transition-opacity duration-300 ease-in-out group-hover:opacity-0 group-focus:opacity-0"
  />

  {/* <!-- Hover image --> */}
  <img 
    src={featurep3s} 
    alt=""
    aria-hidden="true" 
    loading="lazy" decoding="async"
    class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-focus:opacity-100"
  />

  {/* <!-- Caption (optional) --> */}
  <figcaption class="sr-only">
    Cozy crochet pieces — handmade with love.
  </figcaption>
</figure>
          <h3 className="text-lg sm:text-xl text-center">Brown Bear Cardigan</h3>
          <button className="rounded-md px-4 py-2 shadow-md text-xs mt-2 hover:scale-105 transition-all duration-300 ease-in-out cta-btn">
            ADD TO CART
          </button>
        
        </div>

        {/* Box 4 */} 
        <div className="aspect-square p-6 flex flex-col items-center justify-center gap-2 "> 

<figure class="group relative overflow-hidden rounded-xl cursor-pointer  shadow-lg hover:shadow-red-300" tabindex="0">
  {/* <!-- Primary image (SEO-friendly alt text) --> */}
  <img 
    src={featurep4} 
    alt="Handmade pastel pink crochet blanket folded on a chair" 
    loading="lazy" decoding="async"
    class="w-70 h-auto transition-opacity duration-300 ease-in-out group-hover:opacity-0 group-focus:opacity-0"
  />

  {/* <!-- Hover image --> */}
  <img 
    src={featurep4s} 
    alt=""
    aria-hidden="true"
    width="1200" height="800"
    loading="lazy" decoding="async"
    class="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-focus:opacity-100"
  />

  {/* <!-- Caption (optional) --> */}
  <figcaption class="sr-only">
    Cozy crochet pieces — handmade with love.
  </figcaption>
</figure>
          <h3 className="text-lg sm:text-xl text-center">Cherry Cardigan</h3>
          <button className="rounded-md px-4 py-2 shadow-md text-xs mt-2 hover:scale-105 transition-all duration-300 ease-in-out cta-btn">
            ADD TO CART
          </button>
        
        </div>
      </div>
    </div>
  );
};

export default FeatureProducts;

