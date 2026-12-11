const navList = [
  "home",
  "about",
  "experience",
  "work",
  "recognition",
  "skills",
  "contact",
];

const NavigationDots = ({ active }: { active: string }) => {
  return (
    <nav className="app__navigation" aria-label="Section navigation">
      {navList.map((item, index) => (
        <a
          href={`#${item}`}
          key={item + index}
          className={`app__navigation-dot${active === item ? " is-active" : ""}`}
          aria-label={`Go to ${item}`}
        />
      ))}
    </nav>
  );
};

export default NavigationDots;
