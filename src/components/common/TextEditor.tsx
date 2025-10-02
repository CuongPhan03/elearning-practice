"use client";

import { useRef } from "react";
import { Box, useTheme } from "@mui/material";
import type { Editor as TinyMCEEditor } from "tinymce";
import { Editor } from "@tinymce/tinymce-react";

type PropsType = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
};

export default function TextEditor(props: PropsType) {
  const { value, onChange, disabled = false, error = false } = props;

  const theme = useTheme();
  const primaryColor = theme.palette.primary.main;
  const errorColor = theme.palette.error.main;
  const borderColor = theme.palette.divider;

  const editorRef = useRef<TinyMCEEditor | null>(null);

  return (
    <Box
      sx={
        error
          ? { ["--tinymce-border"]: disabled ? borderColor : `${errorColor}88` }
          : {}
      }
    >
      <Editor
        id="text-editor"
        licenseKey="gpl"
        disabled={disabled}
        tinymceScriptSrc="/tinymce/tinymce.min.js"
        onInit={(_, editor) => (editorRef.current = editor)}
        value={value}
        init={{
          height: 300,
          menubar: false,
          branding: false,
          quickbars_insert_toolbar: false,
          image_caption: true,
          plugins: [
            "link",
            "autolink",
            "lists",
            "image",
            "quickbars",
            "fullscreen",
            "searchreplace",
          ],
          toolbar: `
              undo redo | blocks fontsize | bold italic underline | forecolor |
              blockquote link quickimage | align | numlist bullist outdent indent`,
          quickbars_selection_toolbar: "bold italic underline | blockquote",
          font_size_formats: "10pt 12pt 14pt 16pt 18pt",
          block_formats: "Paragraph=p; Heading 1=h3; Heading 2=h4",
          font_family_formats: "",
          content_style: `* { margin: 0 } 
              li+li { margin-top: 0.5em }
              a { background-color: transparent !important }`,
          formats: {
            h3: {
              block: "h3",
              styles: { fontSize: "28px", fontWeight: "500" },
            },
            h4: {
              block: "h4",
              styles: { fontSize: "22px", fontWeight: "500" },
            },
            blockquote: {
              block: "blockquote",
              wrapper: true,
              styles: {
                marginLeft: "0",
                borderLeft: `6px solid ${primaryColor}`,
                paddingLeft: "20px",
              },
            },
            alignleft: {
              selector: "p",
              inline: "img",
              styles: { textAlign: "left" },
            },
            aligncenter: {
              selector: "p",
              inline: "img",
              styles: { textAlign: "center" },
            },
            alignright: {
              selector: "p",
              inline: "img",
              styles: { textAlign: "right" },
            },
            custom_format: [
              {
                selector: "a",
                styles: {
                  color: primaryColor,
                  textDecoration: "underline",
                },
              },
              {
                selector: "ul",
                styles: { paddingLeft: "17px", listStyle: "disc" },
              },
              {
                selector: "ol",
                styles: { paddingLeft: "17px", listStyle: "decimal" },
              },
              {
                selector: "img",
                styles: { display: "inline-block" },
              },
            ],
          },
        }}
        onChange={() =>
          editorRef.current &&
          editorRef.current.formatter.apply("custom_format")
        }
        onEditorChange={(_, e) => onChange(e.getContent())}
      />
    </Box>
  );
}
