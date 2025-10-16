import { Firstname, Secondname } from "./words";
export function generateNickname(category) {
  let name;
  switch (category) {
    case "First":
      name = Firstname;
      break;
    case "Second":
      name = Secondname;
      break;
  }
  const random = name[Math.floor(Math.random() * name.length)];
  const randomPhrase = name[random] || random;
  return randomPhrase;

}
