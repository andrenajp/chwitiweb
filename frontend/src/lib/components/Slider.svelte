<script lang="ts">
  import { onMount } from 'svelte';

  interface Slide { id: number; image: string; url?: string; titre?: string; }
  interface Props { slides: Slide[]; }
  let { slides }: Props = $props();
  let swiperInstance: any = null;
  let currentSlide = $state(0);

  onMount(async () => {
    if (slides.length === 0) return;
    const { default: Swiper } = await import('swiper');
    const { Navigation, Pagination, Autoplay } = await import('swiper/modules');
    await import('swiper/css');
    await import('swiper/css/navigation');
    await import('swiper/css/pagination');

    const container = document.querySelector('.hero-swiper') as HTMLElement;
    if (container) {
      swiperInstance = new Swiper(container, {
        modules: [Navigation, Pagination, Autoplay],
        loop: true,
        autoplay: { delay: 6000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        on: { slideChange: () => { currentSlide = swiperInstance?.realIndex ?? 0; } },
      });
    }
  });
</script>

{#if slides.length > 0}
  <div class="hero-swiper swiper-container relative rounded-xl overflow-hidden">
    <div class="swiper-wrapper">
      {#each slides as slide}
        <div class="swiper-slide">
          <a href={slide.url || '#'} class="block">
            <img src={slide.image} alt={slide.titre || ''} class="w-full h-[300px] md:h-[400px] lg:h-[500px] object-cover" />
            {#if slide.titre}
              <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h2 class="text-2xl md:text-3xl font-heading font-bold text-white">{slide.titre}</h2>
              </div>
            {/if}
          </a>
        </div>
      {/each}
    </div>
    <div class="swiper-pagination"></div>
    <div class="swiper-button-prev"></div>
    <div class="swiper-button-next"></div>
  </div>
{/if}

<style>
  :global(.swiper-button-prev), :global(.swiper-button-next) { color: var(--color-green-neon); }
  :global(.swiper-pagination-bullet-active) { background: var(--color-green-neon); }
</style>