<template>
  <main>
    <header>
      <div class="identity">
        <button
          class="portrait"
          aria-label="View full portrait of Dominik Pawlowski"
          aria-haspopup="dialog"
          @click="photo.showModal()"
        ></button>
        <h1>Dominik Pawlowski</h1>
        <p>Full Stack Developer<span class="separator"> · </span><span class="stack">.NET &amp; Vue.js</span></p>
      </div>
    </header>

    <ol aria-label="Timeline">
      <li v-for="event in timeline" :key="event.label">
        <span class="label">{{ event.label }}</span>
        <div class="milestone">
          <h2>
            <button aria-haspopup="dialog" @click="openPanel(event.panel)">
              {{ event.title }}
            </button>
          </h2>
          <p v-if="event.summary">{{ event.summary }}</p>
          <template v-else>
            <button
              v-for="project in featuredProjects"
              :key="project.href"
              class="project"
              aria-haspopup="dialog"
              @click="openPanel('projects', project)"
            >
              <ProjectBadge :icon="project.icon" />
              {{ project.name }}
              <ExternalArrow />
            </button>
          </template>
        </div>
      </li>
    </ol>

    <footer>
      <SocialLinks>
        <div class="tools">
          <button aria-haspopup="dialog" @click="openPanel('about')">About</button>
          <button aria-haspopup="dialog" @click="openPanel('skills')">Skills</button>
        </div>
      </SocialLinks>
      <SpotifyTrack v-if="playback" :playback="playback" />
    </footer>

    <dialog ref="photo" class="photo" aria-label="Full portrait" @click.self="photo.close()">
      <button class="close" aria-label="Close photo" autofocus @click="photo.close()">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="1.7" />
        </svg>
      </button>
      <a href="/IMG_2741.jpg" target="_blank" rel="noopener" title="Open original photo in a new tab">
        <img src="/IMG_2741.jpg" alt="Dominik standing in front of red canyon cliffs" width="2160" height="2880" />
      </a>
    </dialog>

    <dialog ref="reader" aria-labelledby="panel-title" @click.self="reader.close()">
      <div class="panel">
        <div class="panel-header">
          <h2 id="panel-title">{{ titles[active] }}</h2>
          <button class="close" aria-label="Close" autofocus @click="reader.close()">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="1.7" />
            </svg>
          </button>
        </div>
        <div v-show="active === 'about'" class="about">
          <p>
            I’m a full stack developer based in Wales. At Mad Devs I build APIs
            in .NET and web interfaces in Vue.js for automotive dealerships.
          </p>
          <p>
            In my spare time I experiment with Python and Node.js, building
            small tools to automate everyday tasks. I’m into cars and games,
            and I love hiking, travelling and exploring new places.
          </p>
        </div>
        <div v-show="active === 'experience'">
          <EntryRow v-for="job in workExperience" :key="job.heading" v-bind="job" />
        </div>
        <div v-show="active === 'education'">
          <EntryRow v-for="item in educationExperience" :key="item.heading" v-bind="item" />
        </div>
        <div v-show="active === 'skills'"><SkillsLine /></div>
        <div v-show="active === 'projects'">
          <ProjectRow
            v-for="project in selectedProject ? [selectedProject] : projects"
            :key="project.href"
            v-bind="project"
          />
          <button v-if="selectedProject" class="all-projects" @click="selectedProject = null">
            View all projects
          </button>
        </div>
      </div>
    </dialog>
  </main>
</template>

<script setup>
useSeoMeta({
  title: "Dominik Pawlowski · Full Stack Developer",
  description: "Full stack developer based in Wales, building automotive software with .NET and Vue.js at Mad Devs. Work history, education and personal projects.",
});

const playback = useSpotify();

const timeline = [
  {
    label: "Now",
    title: "Lead Developer at Mad Devs",
    summary: "Building cloud tools for over 1,500 dealerships, from managing leads to signing documents.",
    panel: "experience",
  },
  { label: "Projects", title: "A few things I’ve built", panel: "projects" },
  {
    label: "2024",
    title: "Graduated with first class honours",
    summary: "Digital and Technology Solutions, University of South Wales.",
    panel: "education",
  },
  {
    label: "2020",
    title: "Microsoft Certified",
    summary: "Azure Fundamentals.",
    panel: "education",
  },
  {
    label: "2019",
    title: "Joined the Welsh Revenue Authority",
    summary: "Developed web applications in C#, Vue.js and SQL Server.",
    panel: "experience",
  },
];

const workExperience = [
  {
    heading: "Lead Developer · Mad Devs LTD",
    org: "maddevs.co.uk",
    orgHref: "https://www.maddevs.co.uk/",
    period: "2024 - Present",
    description:
      "Building cloud-based platforms for automotive dealerships such as iTrackLEADS and iStoreDOCS. Creating new user-facing features, ensuring compliance, and integrating with third-party systems. Solutions support 1,500+ dealerships globally and 40% of the AM100, streamlining sales and after-sales operations.",
    tags: ["Vue.js", "MySQL", "MongoDB", "C#", "AWS", "JavaScript"],
  },
  {
    heading: "Software Engineer · Welsh Revenue Authority",
    org: "gov.wales",
    orgHref: "https://www.gov.wales/welsh-revenue-authority",
    period: "2019 - 2024",
    description:
      "End-to-end development on in-house solutions consisting of designing, building and implementing web applications to reduce reliance on third party suppliers. 4 years of experience working in an agile/scrum environment building full stack applications using Vue.js, C#, Microsoft SQL Server, and Microsoft Azure.",
    tags: ["Vue.js", "Azure", "C#", "MS SQL", "JavaScript"],
  },
];

const educationExperience = [
  {
    heading: "BSc (Hons) in Digital and Technology Solutions",
    org: "University of South Wales",
    period: "2019 - 2024",
    description:
      "Graduated with First Class Honours and awarded Best Undergraduate Performance, recognized for academic excellence, dedication, and consistently high achievement throughout my degree.",
  },
  {
    heading: "Azure Fundamentals",
    headingHref: "https://www.credly.com/users/dominik-pawlowski",
    org: "Microsoft Certified",
    period: "2020",
    description:
      "Demonstrated foundational knowledge of cloud services, including how they are deployed and managed using Microsoft Azure, with practical understanding of key concepts such as virtual machines, storage solutions, and networking within the Azure ecosystem.",
  },
  {
    heading: "A-Levels in Maths, Further Maths, Computer Science",
    org: "Coleg Gwent",
    period: "2016 - 2019",
    description:
      "Completed A-Levels in Maths, Further Maths, and Computer Science, building a strong foundation in analytical thinking, problem-solving, and programming skills.",
  },
];

const projects = [
  {
    name: "oneu.se",
    icon: "oneuse",
    href: "https://e5510369.oneu-se.pages.dev/",
    description:
      "Share passwords, API keys or private notes with end-to-end encryption. The decryption key stays in the one-time link, so only you and whoever opens it can read the message.",
  },
  {
    name: "Mergency",
    icon: "mergency",
    href: "https://mergency.app",
    description:
      "Mergency sends GitHub review requests straight to your Slack DMs. A daily digest shows which pull requests still need your review and where teammates have asked you to make changes.",
  },
  {
    name: "HWiNFO Reader",
    icon: "meter",
    href: "https://github.com/5e/streamdeck-hwinfo-plugin",
    description: "A Stream Deck plugin that displays hardware information.",
    count: 25000,
    countPrefix: "It has been downloaded",
    countSuffix: "times.",
  },
  {
    name: "Connected Drive Alerts",
    icon: "car",
    href: "https://github.com/5e/connected-drive-alerts",
    description:
      "Get a message when your BMW starts, unlocks or opens a door.",
  },
  {
    name: "Vue Light Validator",
    icon: "check",
    href: "https://5e.github.io/vue-light-validator/#/",
    description:
      "Light Vue 3 directive for easy form validation using no dependencies.",
  },
  {
    name: "Shorts Redirector",
    href: "https://addons.mozilla.org/en-GB/firefox/addon/shorts-redirector/",
    description:
      "Firefox extension to convert YouTube Shorts into normal videos.",
  },
  {
    name: "Personal Website",
    href: "https://github.com/5e/personal-website",
    description: "The source code for this website.",
  },
];

const featuredProjects = projects.filter((project) => project.icon);

const titles = {
  about: "About",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  skills: "Skills",
};
const photo = ref(null);
const reader = ref(null);
const active = ref("about");
const selectedProject = ref(null);

async function openPanel(name, project = null) {
  active.value = name;
  selectedProject.value = project;
  await nextTick();
  reader.value.showModal();
  reader.value.scrollTop = 0;
}

// Keep links to sections of the previous homepage working.
function openLinkedSection() {
  const section = window.location.hash.slice(1);
  if (Object.hasOwn(titles, section)) openPanel(section);
  else reader.value.close();
}
onMounted(() => {
  openLinkedSection();
  window.addEventListener("hashchange", openLinkedSection);
});
onUnmounted(() => window.removeEventListener("hashchange", openLinkedSection));
</script>

<style scoped>
main {
  --label-width: 84px;
  --indent: 32px;
  --gutter: max(22px, 5vw);
  width: min(640px, 100% - 2 * var(--gutter));
  margin-inline: auto;
  padding-block: clamp(46px, 8vh, 100px) 5rem;
}
header, footer {
  margin-left: calc(var(--label-width) + var(--indent) + 1px);
}
header {
  margin-bottom: 54px;
}
.identity {
  position: relative;
}
.portrait {
  cursor: zoom-in;
  position: absolute;
  top: 50%;
  right: calc(100% + 18px);
  transform: translateY(-50%);
  border-radius: 50%;
  width: 56px;
  aspect-ratio: 1;
  /* Centre the head and shoulders within the full canyon photo. */
  background: var(--surface) url("/IMG_2741.jpg") 56.3% 46.1% / 675% auto no-repeat;
  outline: 1px solid var(--rule);
  outline-offset: 3px;
}
.portrait:hover, .portrait:focus-visible {
  outline: 2px solid var(--accent);
}
h1 {
  font-size: 25px;
  line-height: 1.17;
  letter-spacing: -0.045em;
  font-weight: 600;
  margin: 0;
}
h2 {
  font-size: 17px;
  font-weight: 570;
  margin: 0;
}
p {
  margin: 6px 0 0;
  color: var(--ink-soft);
}
header p {
  margin-top: 4px;
  text-wrap: balance;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: var(--label-width) minmax(0, 1fr);
}
.label {
  padding-top: 5px;
  font: 13px "SFMono-Regular", Menlo, monospace;
  color: var(--ink-soft);
}
.milestone {
  position: relative;
  padding: 0 0 38px var(--indent);
  border-left: 1px solid var(--track);
}
li:last-child .milestone {
  border-color: transparent;
}
.milestone::before {
  content: "";
  position: absolute;
  top: 8px;
  left: -5px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--marker);
  box-shadow: 0 0 0 5px var(--bg);
}
li:first-child .milestone::before {
  background: var(--current);
  box-shadow: 0 0 0 5px var(--halo);
}
.project {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) 12px;
  width: min(100%, 232px);
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  font-size: 15px;
}
.project svg {
  flex: none;
  color: var(--ink-soft);
  margin: 0;
  width: 12px;
}
.tools {
  display: flex;
  align-items: center;
  gap: 20px;
}
button:hover {
  color: var(--accent);
}
dialog {
  background: var(--bg);
  color: var(--ink);
  width: min(540px, 92vw);
  max-height: 86svh;
  scroll-padding-block: 78px 8px;
  border: 1px solid var(--rule);
  border-radius: 18px;
  padding: 0;
  box-shadow: 0 20px 120px #0003;
}
dialog::backdrop {
  background: #11131a66;
  backdrop-filter: blur(6px);
}
.photo {
  width: min(92vw, 69dvh, 2160px);
  max-width: none;
  max-height: none;
  border: none;
  border-radius: 18px;
  overflow: hidden;
}
.photo::backdrop {
  background: #0b1713b3;
}
.photo .close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
}
.photo a, .photo img {
  display: block;
  width: 100%;
  height: auto;
  cursor: zoom-in;
}
.photo a:focus-visible {
  outline-offset: -4px;
}
.panel {
  padding: 0 clamp(18px, 5vw, 28px) 6px;
}
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  border-bottom: 1px solid var(--rule);
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--bg);
}
.panel-header h2 {
  font-size: 23px;
  letter-spacing: -0.04em;
}
.close {
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--surface);
  width: 34px;
  height: 34px;
}
.about {
  padding-block: 18px;
}
.about p {
  font-size: 15px;
  line-height: 1.65;
  margin: 0;
  text-wrap: pretty;
}
.about p + p {
  margin-top: 14px;
}
.all-projects {
  margin-bottom: 14px;
  font-weight: 520;
  font-size: 14px;
  color: var(--accent);
}
@media (max-width: 570px) {
  main {
    --label-width: 58px;
    --indent: 20px;
  }
  .portrait {
    width: 50px;
    right: calc(100% + 16px);
  }
  h1 { font-size: clamp(21px, 6.6vw, 25px); }
  .milestone h2 button { text-wrap: balance; }
  .label { font-size: 11px; padding-top: 6px; }
  p { font-size: 15px; }
}
@media (max-width: 369px) {
  .separator { display: none; }
  .stack { display: block; }
}
</style>
