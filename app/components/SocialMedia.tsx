import { BsGithub } from "react-icons/bs";
import { FaLinkedin, FaRegEnvelope } from "react-icons/fa";

const SocialMedia = () => (
  <div className="app__social" role="group" aria-label="Social links">
    <a
      href="https://github.com/anuragabcr"
      aria-label="GitHub profile"
      target="_blank"
      rel="noopener noreferrer"
    >
      <BsGithub aria-hidden="true" />
    </a>
    <a
      href="https://www.linkedin.com/in/anuragabcr/"
      aria-label="LinkedIn profile"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaLinkedin aria-hidden="true" />
    </a>
    <a href="mailto:anuragabcr@gmail.com" aria-label="Email Anurag">
      <FaRegEnvelope aria-hidden="true" />
    </a>
  </div>
);

export default SocialMedia;
