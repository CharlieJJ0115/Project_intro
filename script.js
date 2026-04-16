const projects = [
  {
    name: "AC_War",
    type: "SOFTWARE GAME",
    tagline: "A two-player tower battle where defense is only half of the plan.",
    story:
      "AC_War turns a defense-only idea into a head-to-head game. Each player protects a tower while sending units forward, looking for the right moment to break through and destroy the opponent's base.",
    highlights: [
      "Both players defend their own tower while building pressure on the opponent.",
      "Characters use path finding and change targets based on tower state and nearby enemies.",
      "Flying, melee, ranged, and tower units create different matchups during battle.",
      "Opening animation, character selection, warnings, and deployment UI make the game easier to follow."
    ],
    techStack: ["Game Design", "Path Finding", "Character System", "Animation", "UI/UX"],
    githubUrl: "https://github.com/CharlieJJ0115/AC_War",
    demoUrl: "https://www.youtube.com/watch?v=UP3DsW4Y3Qc",
    thumbnailUrl: "https://img.youtube.com/vi/UP3DsW4Y3Qc/0.jpg"
  },
  {
    name: "Capybaragotchi",
    type: "FPGA HARDWARE",
    tagline: "A capybara digital pet brought to life on FPGA hardware.",
    story:
      "Capybaragotchi is a handheld electronic pet game inspired by Tamagotchi. Players care for a capybara through an LCD screen, joystick controls, touch detection, and playful state-driven animations.",
    highlights: [
      "Verilog finite state machines control scenes, pet behavior, and the lower-screen menu.",
      "The capybara can idle, sleep, walk, eat, react to touch, and join a mini-game.",
      "Weather, hunger, life status, hot spring events, and cleanup actions add personality.",
      "The build combines FPGA logic, LCD output, joystick input, ultrasonic sensing, and a 3D printed case."
    ],
    techStack: ["Verilog", "FPGA", "FSM", "LCD SPI", "Joystick", "Ultrasonic Sensor"],
    githubUrl: "https://github.com/CharlieJJ0115/Capybaragotchi",
    demoUrl: "https://www.youtube.com/watch?v=ZWOgOFY7l-o",
    thumbnailUrl: "https://img.youtube.com/vi/ZWOgOFY7l-o/0.jpg"
  }
];

const projectList = document.querySelector("#project-list");

function createProjectCard(project, index) {
  const article = document.createElement("article");
  article.className = "project-card";

  const highlights = project.highlights
    .map((highlight) => `<li>${highlight}</li>`)
    .join("");

  const techTags = project.techStack
    .map((tech) => `<span class="tech-tag">${tech}</span>`)
    .join("");

  article.innerHTML = `
    <a class="project-media" href="${project.demoUrl}" target="_blank" rel="noreferrer" aria-label="Watch ${project.name} demo video">
      <img src="${project.thumbnailUrl}" alt="${project.name} demo video thumbnail" loading="lazy">
      <span class="project-index">0${index + 1}</span>
    </a>
    <div class="project-content">
      <p class="project-type">${project.type}</p>
      <h3>${project.name}</h3>
      <p class="project-tagline">${project.tagline}</p>
      <p class="project-story">${project.story}</p>
      <ul class="project-highlights">
        ${highlights}
      </ul>
      <div class="tech-list" aria-label="${project.name} technology stack">
        ${techTags}
      </div>
      <div class="project-actions">
        <a class="button primary" href="${project.githubUrl}" target="_blank" rel="noreferrer">View on GitHub</a>
        <a class="button secondary" href="${project.demoUrl}" target="_blank" rel="noreferrer">Watch Demo</a>
      </div>
    </div>
  `;

  return article;
}

if (projectList) {
  const fragment = document.createDocumentFragment();
  projects.forEach((project, index) => {
    fragment.appendChild(createProjectCard(project, index));
  });
  projectList.appendChild(fragment);
}
