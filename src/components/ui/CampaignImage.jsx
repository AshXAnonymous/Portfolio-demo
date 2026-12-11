export default function CampaignImage({ project, className = '', decorative = false, priority = false, eager = priority, sizes = '100vw' }) {
  return (
    <img
      className={`campaign-image ${className}`}
      src={project.image}
      srcSet={`/images/${project.id}-thumb.webp 320w, /images/${project.id}-small.webp 540w, /images/${project.id}-medium.webp 720w, ${project.image} 1024w`}
      sizes={sizes}
      width="1024"
      height="1536"
      alt={decorative ? '' : project.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  )
}
