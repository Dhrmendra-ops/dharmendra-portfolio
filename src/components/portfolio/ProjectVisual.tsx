import { PortfolioProject } from '../../data/portfolioContent';
import { ICE_ASSETS } from '../../data/assets.js';

export function ProjectVisual({
  project,
  large = false,
}: {
  project: PortfolioProject;
  large?: boolean;
}) {
  const artwork = project.artwork;

  return (
    <div
      className={`project-visual project-visual--${project.visual}${large ? ' project-visual--large' : ''}`}
      role={project.id === 'ice-on-fire' ? undefined : 'img'}
      aria-label={project.id === 'ice-on-fire' ? undefined : project.imageAlt}
    >
      {project.id === 'ice-on-fire' && (
        <picture className="project-image-art">
          <source type="image/webp" srcSet={ICE_ASSETS.paneerSkewers.srcSet} sizes={ICE_ASSETS.paneerSkewers.sizes} />
          <img
            src={ICE_ASSETS.paneerSkewers.src}
            alt={ICE_ASSETS.paneerSkewers.alt}
            width={ICE_ASSETS.paneerSkewers.width}
            height={ICE_ASSETS.paneerSkewers.height}
            loading={large ? 'eager' : 'lazy'}
            decoding="async"
          />
        </picture>
      )}
      {artwork.type === 'poster' && project.id !== 'ice-on-fire' && (
        <div className="ice-art">
          <div className="ice-art__sun" />
          <span className="ice-art__overline">{artwork.eyebrow}</span>
          <span className="ice-art__ice">{artwork.headline[0]}</span>
          <span className="ice-art__on">{artwork.headline[1]}</span>
          <span className="ice-art__fire">{artwork.headline[2]}</span>
          <span className="ice-art__footer">{artwork.footer}</span>
          <span className="ice-art__star">✳</span>
        </div>
      )}

      {artwork.type === 'website' && (
        <div className="web-art">
          <div className="web-art__browser">
            <div className="web-art__browser-bar"><i /><i /><i /><span>{artwork.domain}</span></div>
            <div className="web-art__nav"><b>{artwork.brand}</b><span>{artwork.navigation.join('　')}</span></div>
            <div className="web-art__hero">
              <span>{artwork.eyebrow}</span>
              <strong>{artwork.headline[0]}<br />{artwork.headline[1]}</strong>
              <i className="web-art__photo" />
              <small>{artwork.button}</small>
            </div>
            <div className="web-art__footer">{artwork.footer}</div>
          </div>
        </div>
      )}

      {artwork.type === 'perfume' && (
        <div className="perfume-art">
          <span className="perfume-art__halo" />
          <span className="perfume-art__caption">{artwork.brand} <span>{artwork.descriptor}</span></span>
          <div className="perfume-art__bottle">
            <span className="perfume-art__cap" />
            <span className="perfume-art__neck" />
            <span className="perfume-art__glass">
              <span className="perfume-art__label">{artwork.mark}<br /><i>{artwork.label}</i></span>
            </span>
          </div>
          <span className="perfume-art__base">{artwork.footer}</span>
        </div>
      )}
    </div>
  );
}
