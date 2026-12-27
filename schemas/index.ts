import job from "./job";
import profile from "./profile";
import photo from "./photo";
import work from "./work";
import post from "./post";
import author from "./author";
import heroe from "./heroe";
import { youtube } from "./youtube";
import { table } from "./table";
import blockContent from "./blockContent";
import quiz from "./quiz";

export const schemaTypes = [
  profile,
  job,
  photo,
  work,
  post,
  author,
  heroe,

  // Reference types
  blockContent,
  youtube,
  table,
  quiz,
];
