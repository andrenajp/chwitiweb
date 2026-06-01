<script lang="ts">
  interface Props {
    variant?: 'header' | 'footer' | 'mobile';
  }

  let { variant = 'header' }: Props = $props();

  const socialLinks = [
    { platform: 'facebook', url: 'https://www.facebook.com/chwitiweb', icon: 'fa-facebook-f', label: 'Facebook' },
    { platform: 'youtube', url: 'https://www.youtube.com/channel/UCjuXTtMmWkNW9cXRAdHBK-Q', icon: 'fa-youtube', label: 'YouTube' },
    { platform: 'twitter', url: 'https://twitter.com/chwitiweb', icon: 'fa-x-twitter', label: 'X (Twitter)' },
    { platform: 'instagram', url: 'https://instagram.com/chwitiweb', icon: 'fa-instagram', label: 'Instagram' },
    { platform: 'snapchat', url: 'https://www.snapchat.com/add/chwitiweb', icon: 'fa-snapchat', label: 'Snapchat' },
    { platform: 'apple', url: 'https://itunes.apple.com/fr/app/chwitiweb/id1451952104', icon: 'fa-apple', label: 'App Store' },
    { platform: 'android', url: 'https://play.google.com/store/apps/details?id=com.icreo.chwitiweb', icon: 'fa-android', label: 'Google Play' },
  ];

  const sizeClasses: Record<string, string> = {
    header: 'text-sm gap-3',
    footer: 'text-lg gap-4',
    mobile: 'text-xl gap-4',
  };

  const iconClasses: Record<string, string> = {
    header: 'w-8 h-8',
    footer: 'w-10 h-10',
    mobile: 'w-10 h-10',
  };
</script>

<div class="flex items-center {sizeClasses[variant]}">
  {#each socialLinks as link}
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      title={link.label}
      class="flex items-center justify-center {iconClasses[variant]} rounded-full
             text-green-neon hover:text-yellow transition-colors duration-200
             {variant === 'header' ? 'hover:bg-green-primary/20' : ''}"
    >
      <i class="fab {link.icon}"></i>
    </a>
  {/each}
</div>