import { BaseComponent } from '../../core/base/base.component';
import { ShowroomService } from './showroom.service';
import { ShowroomImage, Brand } from './showroom.types';
import './showroom.page.scss';

export class ShowroomPage extends BaseComponent {
  private service: ShowroomService;
  private images: ShowroomImage[] = [];
  private brands: Brand[] = [];
  private isMobile: boolean = false;
  private currentImageIndex: number = 0;
  private shownImages: ShowroomImage[] = [];
  
  // Desktop overlay gallery
  private globalX: number = 0;
  private globalY: number = 0;
  private threshold: number = 80;
  private zIndex: number = 1;
  private currentDisplayImg: ShowroomImage | null = null;
  private overlayImages: HTMLImageElement[] = [];
  private currentOverlayImg: HTMLImageElement | null = null;
  private animationFrame: number | null = null;

  // Waterfall scroll control
  private loadedImages: Set<string> = new Set();
  private isLoading: boolean = false;
  private pageSize: number = 4; // Images to load per scroll
  private currentPage: number = 1;

  constructor() {
    super('div', 'showroom-page');
    this.service = ShowroomService.getInstance();
    this.checkDevice();
  }

  async render(): Promise<HTMLElement> {
    this.images = this.service.getImages();
    this.brands = this.service.getBrands();

    this.element.innerHTML = `
      <!-- Gallery Modal -->
      <div id="galleryModal" class="gallery-modal">
        <span id="closeModal">&times;</span>
        <div class="modal-content">
          <img id="galleryModalImg" src="" alt="" />
          <div class="modal-info" id="modalInfo"></div>
          <div class="modal-nav">
            <button id="prevImage" class="modal-nav-btn">←</button>
            <button id="nextImage" class="modal-nav-btn">→</button>
          </div>
        </div>
      </div>

      <!-- Share Modal -->
      <div id="shareModal" class="share-modal">
        <div class="share-content">
          <h3>Share to Social</h3>
          <div class="share-options" id="shareOptions"></div>
          <button id="closeShare" class="close-share">×</button>
        </div>
      </div>

      <!-- Loading Indicator -->
      <div id="loadingIndicator" class="loading-indicator" style="display: none;">
        <div class="spinner"></div>
        <span>Loading more styles...</span>
      </div>

      <!-- Breadcrumb -->
      <section class="breadcrumb-section bread-normal">
        <div class="container">
          <div class="row">
            <div class="col-lg-6 col-md-6">
              <div class="breadcrumb-option">
                <a href="/">Home</a>
                <span>Show Room</span>
              </div>
            </div>
            <div class="col-lg-6 col-md-6 text-right">
              <div class="breadcrumb-text">
                <h3>SARTOR Showroom</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Gallery Section -->
      <div class="gallery-section">
        <!-- Desktop Overlay Gallery -->
        <div id="overlayGallery" class="overlay-gallery-wrapper" style="display: ${!this.isMobile ? 'block' : 'none'};">
          ${this.renderOverlayImages()}
        </div>

        <!-- Mobile Waterfall Gallery -->
        <div id="waterfallGallery" class="waterfall-gallery-wrapper" style="display: ${this.isMobile ? 'block' : 'none'};">
          ${this.renderWaterfallImages()}
        </div>
      </div>
    `;

    // Set up galleries after DOM is ready
    setTimeout(() => {
      this.setupGallery();
      this.setupModal();
      this.setupShareModal();
      this.setupScrollListener();
    }, 100);
    
    return this.element;
  }

  private renderOverlayImages(): string {
    return this.images.map((img, index) => `
      <img class="overlay-image" 
           src="${img.url}" 
           data-id="${img.id}"
           data-brand="${img.brandName}"
           data-slug="${img.brandSlug}"
           data-collection="${img.collection || ''}"
           data-likes="${img.likes}"
           data-shares="${img.shares}"
           style="display: ${index === 0 ? 'block' : 'none'}; top: 50%; left: 50%;"
           alt="${img.brandName} ${img.collection || ''}" />
    `).join('');
  }

  private renderWaterfallImages(): string {
    // Only render initial batch of images
    const initialCount = this.pageSize * 2; // Show 8 images initially
    const initialImages = this.images.slice(0, initialCount);
    
    // Mark these as loaded
    initialImages.forEach(img => this.loadedImages.add(img.id));
    
    return initialImages.map((img, index) => {
      // Random values for waterfall effect
      const tx = Math.floor(Math.random() * 40) + 5; // 5-45vw
      const ty = Math.floor(Math.random() * 81) + 41; // 41-122%
      const delay = index * 0.15; // Staggered drop
      const rotation = Math.floor(Math.random() * 6) - 3; // -3 to 3 degrees
      
      return `
        <img class="waterfall-image" 
             src="${img.url}" 
             data-id="${img.id}"
             data-brand="${img.brandName}"
             data-slug="${img.brandSlug}"
             data-collection="${img.collection || ''}"
             data-likes="${img.likes}"
             data-shares="${img.shares}"
             data-index="${index}"
             data-tx="${tx}"
             data-ty="${ty}"
             data-rotation="${rotation}"
             style="
               --tx: ${tx}vw;
               --ty: -${ty}%;
               --rotation: ${rotation}deg;
               animation-delay: ${delay}s;
               opacity: 0;
             "
             loading="lazy"
             alt="${img.brandName} ${img.collection || ''}" />
      `;
    }).join('');
  }

  private checkDevice(): void {
    const checkScreen = () => {
      const wasMobile = this.isMobile;
      this.isMobile = window.innerWidth <= 768 || 'ontouchstart' in window;
      
      if (wasMobile !== this.isMobile) {
        console.log(`Switching to ${this.isMobile ? 'mobile' : 'desktop'} mode`);
        this.refreshGallery();
      }
    };
    
    checkScreen();
    
    let resizeTimer: any;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        checkScreen();
      }, 250);
    });
  }

  private refreshGallery(): void {
    const overlay = document.getElementById('overlayGallery');
    const waterfall = document.getElementById('waterfallGallery');
    
    if (overlay && waterfall) {
      if (!this.isMobile) {
        overlay.style.display = 'block';
        waterfall.style.display = 'none';
        overlay.innerHTML = this.renderOverlayImages();
        setTimeout(() => this.setupOverlayGallery(), 50);
      } else {
        overlay.style.display = 'none';
        waterfall.style.display = 'block';
        waterfall.innerHTML = this.renderWaterfallImages();
        setTimeout(() => {
          this.setupWaterfallGallery();
          this.setupScrollListener();
        }, 50);
      }
    }
  }

  private setupGallery(): void {
    if (!this.isMobile) {
      this.setupOverlayGallery();
    } else {
      this.setupWaterfallGallery();
    }
  }

  private setupOverlayGallery(): void {
    const overlayGallery = document.getElementById('overlayGallery');
    if (!overlayGallery) return;

    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }

    this.overlayImages = Array.from(document.querySelectorAll('.overlay-image')) as HTMLImageElement[];
    if (this.overlayImages.length === 0) return;

    this.currentOverlayImg = this.overlayImages[0];
    this.shownImages = [this.images[0]];
    this.globalX = window.innerWidth / 2;
    this.globalY = window.innerHeight / 2;
    this.zIndex = 1;

    this.currentOverlayImg.style.display = 'block';
    this.currentOverlayImg.style.top = '50%';
    this.currentOverlayImg.style.left = '50%';
    this.currentOverlayImg.style.zIndex = String(this.zIndex++);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = overlayGallery.getBoundingClientRect();
      const x = e.clientX;
      const y = e.clientY - rect.top;

      if (Math.abs(x - this.globalX) > this.threshold || Math.abs(y - this.globalY) > this.threshold) {
        this.globalX = x;
        this.globalY = y;
        
        if (this.currentOverlayImg) {
          this.currentOverlayImg.style.display = 'block';
          this.currentOverlayImg.style.top = `${y}px`;
          this.currentOverlayImg.style.left = `${x}px`;
          this.currentOverlayImg.style.zIndex = String(this.zIndex++);
          
          const imageData = this.images.find(img => img.id === this.currentOverlayImg?.dataset.id);
          if (imageData && !this.shownImages.some(si => si.id === imageData.id)) {
            this.shownImages.push(imageData);
            if (this.shownImages.length > 6) {
              const removed = this.shownImages.shift();
              this.overlayImages.forEach(img => {
                if (img.dataset.id === removed?.id) {
                  img.style.display = 'none';
                }
              });
            }
          }

          const currentIndex = this.overlayImages.indexOf(this.currentOverlayImg);
          const nextIndex = (currentIndex + 1) % this.overlayImages.length;
          this.currentOverlayImg = this.overlayImages[nextIndex];
        }
      }
    };

    overlayGallery.addEventListener('mousemove', (e) => {
      if (this.animationFrame) {
        cancelAnimationFrame(this.animationFrame);
      }
      this.animationFrame = requestAnimationFrame(() => handleMouseMove(e));
    });

    this.overlayImages.forEach(img => {
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openModal(img.dataset.id || '');
      });
    });

    overlayGallery.style.cursor = 'none';
  }

  private setupWaterfallGallery(): void {
    const waterfallImages = Array.from(document.querySelectorAll('.waterfall-image')) as HTMLImageElement[];
    
    waterfallImages.forEach((img) => {
      const tx = img.dataset.tx || '20';
      const ty = img.dataset.ty || '50';
      const rotation = img.dataset.rotation || '0';
      
      // Set initial styles
      img.style.transform = `translate3d(${tx}vw, -${ty}%, 0) rotate(${rotation}deg)`;
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.3, 1.1), transform 0.3s ease';
      
      // Trigger drop animation after a small delay
      setTimeout(() => {
        img.style.opacity = '1';
      }, 100);
      
      img.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLElement;
        this.openModal(target.dataset.id || '');
      });

      // Add hover effect
      img.addEventListener('mouseenter', () => {
        img.style.transform = `translate3d(${tx}vw, -${ty}%, 0) rotate(${rotation}deg) scale(1.02)`;
      });
      
      img.addEventListener('mouseleave', () => {
        img.style.transform = `translate3d(${tx}vw, -${ty}%, 0) rotate(${rotation}deg) scale(1)`;
      });
    });
  }

  private setupScrollListener(): void {
    const waterfallGallery = document.getElementById('waterfallGallery');
    if (!waterfallGallery) return;

    const handleScroll = () => {
      if (this.isLoading) return;

      const lastImage = document.querySelector('.waterfall-image:last-child');
      if (!lastImage) return;

      const rect = lastImage.getBoundingClientRect();
      const isNearBottom = rect.bottom <= window.innerHeight + 200;

      if (isNearBottom) {
        this.loadMoreImages();
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('touchmove', handleScroll);
  }

  private async loadMoreImages(): Promise<void> {
    if (this.isLoading) return;
    
    const loadedCount = this.loadedImages.size;
    if (loadedCount >= this.images.length) {
      console.log('All images loaded');
      return;
    }

    this.isLoading = true;
    
    // Show loading indicator
    const loadingIndicator = document.getElementById('loadingIndicator');
    if (loadingIndicator) {
      loadingIndicator.style.display = 'flex';
    }

    // Simulate loading delay for effect
    await new Promise(resolve => setTimeout(resolve, 800));

    // Get next batch of images
    const nextBatch = this.images.slice(loadedCount, loadedCount + this.pageSize);
    
    if (nextBatch.length > 0) {
      const waterfallGallery = document.getElementById('waterfallGallery');
      
      nextBatch.forEach((img, batchIndex) => {
        const tx = Math.floor(Math.random() * 40) + 5;
        const ty = Math.floor(Math.random() * 81) + 41;
        const rotation = Math.floor(Math.random() * 6) - 3;
        const delay = batchIndex * 0.15;
        
        const imgElement = document.createElement('img');
        imgElement.className = 'waterfall-image';
        imgElement.src = img.url;
        imgElement.setAttribute('data-id', img.id);
        imgElement.setAttribute('data-brand', img.brandName);
        imgElement.setAttribute('data-slug', img.brandSlug);
        imgElement.setAttribute('data-collection', img.collection || '');
        imgElement.setAttribute('data-likes', img.likes.toString());
        imgElement.setAttribute('data-shares', img.shares.toString());
        imgElement.setAttribute('data-tx', tx.toString());
        imgElement.setAttribute('data-ty', ty.toString());
        imgElement.setAttribute('data-rotation', rotation.toString());
        imgElement.style.setProperty('--tx', `${tx}vw`);
        imgElement.style.setProperty('--ty', `-${ty}%`);
        imgElement.style.setProperty('--rotation', `${rotation}deg`);
        imgElement.style.animationDelay = `${delay}s`;
        imgElement.style.opacity = '0';
        imgElement.style.transform = `translate3d(${tx}vw, -${ty}%, 0) rotate(${rotation}deg)`;
        imgElement.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.3, 1.1), transform 0.3s ease';
        imgElement.alt = `${img.brandName} ${img.collection || ''}`;
        imgElement.loading = 'lazy';
        
        // Add click handler
        imgElement.addEventListener('click', (e) => {
          this.openModal((e.currentTarget as HTMLElement).dataset.id || '');
        });

        // Add hover effect
        imgElement.addEventListener('mouseenter', () => {
          imgElement.style.transform = `translate3d(${tx}vw, -${ty}%, 0) rotate(${rotation}deg) scale(1.02)`;
        });
        
        imgElement.addEventListener('mouseleave', () => {
          imgElement.style.transform = `translate3d(${tx}vw, -${ty}%, 0) rotate(${rotation}deg) scale(1)`;
        });

        waterfallGallery?.appendChild(imgElement);
        
        // Trigger drop animation
        setTimeout(() => {
          imgElement.style.opacity = '1';
        }, 100);
        
        this.loadedImages.add(img.id);
      });
    }

    // Hide loading indicator
    if (loadingIndicator) {
      setTimeout(() => {
        loadingIndicator.style.display = 'none';
      }, 500);
    }

    this.isLoading = false;
  }

  private setupModal(): void {
    const modal = document.getElementById('galleryModal');
    const closeBtn = document.getElementById('closeModal');
    const prevBtn = document.getElementById('prevImage');
    const nextBtn = document.getElementById('nextImage');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (modal) {
          modal.style.opacity = '0';
          setTimeout(() => {
            modal.style.display = 'none';
          }, 200);
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.navigateModal(-1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.navigateModal(1));
    }

    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
          modal.style.display = 'none';
        }, 200);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (modal?.style.display === 'flex') {
        if (e.key === 'Escape') {
          modal.style.opacity = '0';
          setTimeout(() => {
            modal.style.display = 'none';
          }, 200);
        }
        if (e.key === 'ArrowLeft') this.navigateModal(-1);
        if (e.key === 'ArrowRight') this.navigateModal(1);
      }
    });
  }

  private setupShareModal(): void {
    const shareModal = document.getElementById('shareModal');
    const closeShare = document.getElementById('closeShare');

    if (closeShare) {
      closeShare.addEventListener('click', () => {
        if (shareModal) {
          shareModal.style.opacity = '0';
          setTimeout(() => {
            shareModal.style.display = 'none';
          }, 200);
        }
      });
    }

    window.addEventListener('click', (e) => {
      if (e.target === shareModal) {
        shareModal.style.opacity = '0';
        setTimeout(() => {
          shareModal.style.display = 'none';
        }, 200);
      }
    });
  }

  private openModal(imageId: string): void {
    const index = this.images.findIndex(i => i.id === imageId);
    if (index === -1) return;

    this.currentImageIndex = index;
    this.updateModalContent();
    
    const modal = document.getElementById('galleryModal');
    if (modal) {
      modal.style.display = 'flex';
      setTimeout(() => {
        modal.style.opacity = '1';
      }, 10);
    }
  }

  private navigateModal(direction: number): void {
    const newIndex = this.currentImageIndex + direction;
    if (newIndex >= 0 && newIndex < this.images.length) {
      this.currentImageIndex = newIndex;
      this.updateModalContent();
    }
  }

  private updateModalContent(): void {
    const image = this.images[this.currentImageIndex];
    const modalImg = document.getElementById('galleryModalImg') as HTMLImageElement;
    const modalInfo = document.getElementById('modalInfo');

    if (modalImg && modalInfo && image) {
      modalImg.src = image.url;
      
      modalInfo.innerHTML = `
        <div class="brand-header">
          <h3>${image.brandName}</h3>
          <span class="collection">${image.collection || 'Latest Collection'}</span>
        </div>
        
        <div class="stats">
          <span><i class="fa fa-heart"></i> ${image.likes}</span>
          <span><i class="fa fa-share"></i> ${image.shares}</span>
          <span><i class="fa fa-eye"></i> ${image.views}</span>
        </div>

        <div class="action-buttons">
          <button class="action-btn like-btn" data-id="${image.id}">
            <i class="fa fa-heart"></i> Like
          </button>
          <button class="action-btn share-btn" data-id="${image.id}">
            <i class="fa fa-share"></i> Share
          </button>
          <a href="https://${image.brandSlug}.sartor.io" class="action-btn" target="_blank" rel="noopener noreferrer">
            <i class="fa fa-store"></i> Visit Store
          </a>
        </div>
      `;

      const likeBtn = modalInfo.querySelector('.like-btn');
      if (likeBtn) {
        likeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.service.incrementLikes(image.id);
          image.likes++;
          likeBtn.innerHTML = `<i class="fa fa-heart"></i> Liked! (${image.likes})`;
        });
      }

      const shareBtn = modalInfo.querySelector('.share-btn');
      if (shareBtn) {
        shareBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openShareModal(image);
        });
      }
    }
  }

  private openShareModal(image: ShowroomImage): void {
    const shareModal = document.getElementById('shareModal');
    const shareOptions = document.getElementById('shareOptions');
    
    if (!shareModal || !shareOptions) return;

    this.service.incrementShares(image.id);
    image.shares++;

    const shareText = encodeURIComponent(
      `Discover ${image.brandName} on SARTOR! 🔥\n` +
      `Shop authentic Black fashion at sartor.io/showroom\n` +
      `#Sartor #${image.brandName} #BlackFashion #SupportBlackOwned`
    );
    
    const shareUrl = encodeURIComponent(`https://sartor.io/showroom?brand=${image.brandSlug}&id=${image.id}`);
    const shareImage = encodeURIComponent(window.location.origin + image.url);

    shareOptions.innerHTML = `
      <a href="https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}" 
         target="_blank" rel="noopener noreferrer" class="share-option twitter">
        <i class="fa fa-twitter"></i> Twitter
      </a>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" 
         target="_blank" rel="noopener noreferrer" class="share-option facebook">
        <i class="fa fa-facebook"></i> Facebook
      </a>
      <a href="https://www.instagram.com/" 
         target="_blank" rel="noopener noreferrer" class="share-option instagram">
        <i class="fa fa-instagram"></i> Instagram
      </a>
      <a href="https://pinterest.com/pin/create/button/?url=${shareUrl}&media=${shareImage}&description=${shareText}" 
         target="_blank" rel="noopener noreferrer" class="share-option pinterest">
        <i class="fa fa-pinterest"></i> Pinterest
      </a>
      <a href="https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=SARTOR%20Showroom&summary=${shareText}" 
         target="_blank" rel="noopener noreferrer" class="share-option linkedin">
        <i class="fa fa-linkedin"></i> LinkedIn
      </a>
      <button class="share-option copy-link" data-url="https://sartor.io/showroom?brand=${image.brandSlug}&id=${image.id}">
        <i class="fa fa-link"></i> Copy Link
      </button>
    `;

    const copyBtn = shareOptions.querySelector('.copy-link');
    if (copyBtn) {
      copyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = (e.currentTarget as HTMLElement).dataset.url || '';
        navigator.clipboard.writeText(url).then(() => {
          alert('Link copied to clipboard!');
        });
      });
    }

    shareModal.style.display = 'flex';
    setTimeout(() => {
      shareModal.style.opacity = '1';
    }, 10);
  }
}