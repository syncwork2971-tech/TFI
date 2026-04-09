/**
 * Smart Cloudinary Optimizer
 * - 'grid': Small, fast, cropped to 4:5 for perfect alignment
 * - 'full': High-res, no cropping, crystal clear for zooming
 */
export function optimizeUrl(url: string, type: 'grid' | 'full' = 'grid') {
  if (!url || !url.includes('cloudinary.com')) return url;
  
  // Clean existing params if any
  const cleanUrl = url.replace(/\/f_auto,q_auto:[^/]+\//, '/upload/');
  
  const params = type === 'grid'
    ? 'f_auto,q_auto,w_800,h_1000,c_fill,g_auto/' // Premium grid fill
    : 'f_auto,q_auto:best,w_2500,c_limit/';      // Ultra high-res zoom
    
  return cleanUrl.replace('/upload/', `/upload/${params}`);
}
