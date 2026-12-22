<script setup lang="ts">
import {
  RiArrowRightLine,
  RiAtLine,
  RiCodeSSlashLine,
  RiDiscordLine,
  RiFlashlightLine,
  RiFlightTakeoffLine
} from '@remixicon/vue'

definePageMeta({
  title: 'About',
  description: 'Portuguese Air Traffic Controller and Full-Stack Developer building robust back-end systems, open-source tools, and Minecraft plugins.'
})

const emailId = useId()
</script>

<template>
  <article class="about">
    <header class="about-header">
      <h1 class="about-title">
        I'm <strong>Rui Pereira</strong>, a Portuguese Air Traffic Controller &amp; <span class="nowrap">Full-Stack</span> Developer.
      </h1>
      <p class="about-bio">
        I focus on building robust back-end systems and diverse software tools, with a strong footprint in the open-source world and the gaming community.
      </p>
      <p class="about-bio">
        My curiosity for programming started early while exploring Minecraft servers — tinkering with how they worked quickly turned into writing plugins of my own and sparked a lasting passion for software development.
      </p>
    </header>

    <AboutSection title="What I do">
      <ul class="item-list" role="list">
        <li class="item-row">
          <RiFlightTakeoffLine class="item-icon" aria-hidden="true" />
          <span>
            <strong>Air Traffic Controller</strong> for the
            <a href="https://emfa.pt" target="_blank" rel="noopener noreferrer" class="inline-link">Portuguese Air Force</a>,
            supporting national defense through precise flight coordination and mission safety.
          </span>
        </li>
        <li class="item-row">
          <RiCodeSSlashLine class="item-icon" aria-hidden="true" />
          <span>
            <strong>Hobbyist Full-Stack Developer</strong> building private and open-source projects while constantly exploring new tech.
          </span>
        </li>
      </ul>
    </AboutSection>

    <AboutSection title="Featured project">
      <div class="item-row">
        <RiFlashlightLine class="item-icon" aria-hidden="true" />
        <span>
          <a href="https://github.com/RuiPereiraDev/SimpleScore" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>SimpleScore</strong></a>
          — a Minecraft server plugin that lets you create custom animated scoreboards with key information, announcements, and player stats.
        </span>
      </div>
      <NuxtLink to="/projects" class="more-link">
        See all projects
        <RiArrowRightLine class="more-link-icon" aria-hidden="true" />
      </NuxtLink>
    </AboutSection>

    <AboutSection title="Contact">
      <ul class="item-list" role="list">
        <li class="item-row">
          <RiDiscordLine class="item-icon" aria-hidden="true" />
          <span>
            Need support for a project of mine?
            <a href="https://discord.gg/cJnzTDGphE" target="_blank" rel="noopener noreferrer" class="inline-link">Join my Discord server</a>.
          </span>
        </li>
        <li class="item-row">
          <RiAtLine class="item-icon" aria-hidden="true" />
          <span>
            For business or formal inquiries, email me at
            <span class="email-inline">
              <a :id="emailId" href="mailto:me@ruipereira.dev" class="inline-link">me@ruipereira.dev</a>
              <CopyButton :target-id="emailId" label="Copy email address" tooltip="Copy email" />
            </span>
          </span>
        </li>
      </ul>
    </AboutSection>
  </article>
</template>

<style scoped lang="scss">
@use '~/scss/mixins';

.about {
  width: 100%;
  margin-inline: auto;
  padding: clamp(2rem, 5vh, 3.5rem) 1rem;
  text-align: start;

  @include mixins.lg {
    width: 68%;

    @include mixins.xxl {
      width: 52%;
      max-inline-size: 56rem;
    }
  }
}

.nowrap {
  white-space: nowrap;
}

.about-title {
  margin: 0 0 1.25rem;
  font-size: clamp(1.65rem, 1.25rem + 1.35vw, 2.25rem);
  font-weight: 600;
  line-height: 1.3;
  text-wrap: balance;

  strong {
    color: var(--primary);
  }
}

.about-bio {
  margin: 0;
  font-size: clamp(1rem, 0.96rem + 0.2vw, 1.075rem);
  line-height: 1.7;
  color: var(--text-muted);
  text-wrap: pretty;
  overflow-wrap: break-word;

  & + .about-bio {
    margin-block-start: 0.9rem;
  }
}

.item-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.item-row {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  line-height: 1.65;
  color: var(--text-muted);
  text-wrap: pretty;
  overflow-wrap: break-word;

  strong {
    color: var(--body-text-color);
    font-weight: 600;
  }
}

.item-icon {
  flex: 0 0 auto;
  width: 1.25rem;
  height: 1.25rem;
  margin-block-start: 0.22em;
  color: var(--primary);
}

.inline-link {
  color: var(--link-color);
  text-decoration: underline;
  text-decoration-color: var(--primary);
  text-underline-offset: 0.22em;
  text-decoration-thickness: 2px;
  transition: color 0.15s ease;

  &:hover {
    color: var(--link-hover-color);
  }
}

.email-inline {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  white-space: nowrap;
}

.more-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-block-start: 1rem;
  margin-inline-start: 2.1rem;
  font-size: 0.95rem;
  color: var(--body-text-color);
  transition: color 0.15s ease;

  &:hover {
    color: var(--primary);

    .more-link-icon {
      transform: translateX(3px);
    }
  }
}

.more-link-icon {
  width: 1rem;
  height: 1rem;
  transition: transform 0.15s ease;
}

@media (prefers-reduced-motion: reduce) {
  .inline-link,
  .more-link,
  .more-link-icon {
    transition: none;
  }

  .more-link:hover .more-link-icon {
    transform: none;
  }
}
</style>
