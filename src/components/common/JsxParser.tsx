import parse from "html-react-parser";

type PropsType = {
  htmlString: string;
};

export default function JsxParser({ htmlString }: PropsType) {
  return parse(htmlString);
}
