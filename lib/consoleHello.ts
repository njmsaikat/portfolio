// A hello for anyone who opens the browser console (the old site had one too).
// Runs once per page load, from ThemeProvider, so it costs no extra request.

// Figlet "small" letters, joined line by line so the banner always lines up.
const LETTERS: Record<string, string[]> = {
  S: [" ___ ", "/ __|", "\\__ \\", "|___/"],
  A: ["   _   ", "  /_\\  ", " / _ \\ ", "/_/ \\_\\"],
  I: [" ___ ", "|_ _|", " | | ", "|___|"],
  K: [" _  __", "| |/ /", "| ' < ", "|_|\\_\\"],
  T: [" _____ ", "|_   _|", "  | |  ", "  |_|  "],
  R: [" ___ ", "| _ \\", "|   /", "|_|_\\"],
  O: ["  ___  ", " / _ \\ ", "| (_) |", " \\___/ "],
  Y: ["__   __", "\\ \\ / /", " \\ V / ", "  |_|  "],
  " ": ["  ", "  ", "  ", "  "],
};

const banner = (text: string) =>
  [0, 1, 2, 3].map((row) => [...text].map((ch) => LETTERS[ch][row]).join("")).join("\n");

const SLOTH = String.raw`
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     \\\    ||                ||    ///
       \\\  ||                ||  ///
          .-''--------------''-.
         /     .--.    .--.     \
        |     ( -- )  ( -- )     |        z
        |      '--'    '--'      |      z
         \          __          /     z
          '.       \__/       .'
            '-..__________..-'
`;

let said = false;

export function sayHello() {
  if (said) return;
  said = true;
  const accent = "color:#34d399;font-weight:bold";
  const muted = "color:#94a3b8";
  console.log(`%c${banner("SAIKAT ROY")}`, `${accent};font-family:monospace;line-height:1.1`);
  console.log(`%c${SLOTH}`, "color:#a3e635;font-family:monospace;line-height:1.15");
  console.log(
    "%cHey, you opened the console. Respect. 🦥\n\n" +
      "%cMeet the office sloth. It's the slowest thing on this site:\n" +
      "the pages are static HTML, and the backends I build don't take naps.\n\n" +
      "Peeking at the code? Next.js, statically exported. No jQuery was harmed.\n" +
      "Hiring, or got a backend that keeps falling asleep? → %chttps://saikatroy.netlify.app/#contact",
    `${accent};font-size:14px`,
    muted,
    accent,
  );
}
