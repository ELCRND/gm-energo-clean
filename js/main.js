import { BgVideo } from "./scripts/BgVideo.js";
import { Header } from "./scripts/Header.js";
import { Animation } from "./scripts/Animation.js";
import { ConsultationForm } from "./scripts/ConsultationForm.js";
import { HeroSlider, ProjectsSlider } from "./scripts/Sliders.js";
import { RequestForm } from "./scripts/RequestForm.js";
import { ContactsForm } from "./scripts/ContactsForm.js";

document.addEventListener("DOMContentLoaded", () => {
  new BgVideo(); // hero bg video

  new Header();

  new Animation(); // scroll animation

  HeroSlider();

  ProjectsSlider();

  new RequestForm();

  new ContactsForm();

  // popup / consultation form
  new ConsultationForm();
});
