@param String content
@param boolean contentInvalid

<div>
  <div>
    <!--
      Never indent textarea/pre content: leading spaces become part of the value
      (e.g. Markdown code blocks). The newline after ">" is dropped by HTML parsers.
    -->
    <textarea
      id="banner-content"
      name="content"
      class="textarea min-h-48"
      maxlength="50000"
      aria-invalid="${String.valueOf(contentInvalid)}"
      :hidden="data.editorState === 'ready'"
    >
${content}</textarea>
    <textarea id="short" name="short">${content}</textarea>
    <textarea
      id="mixed-content"
      name="mixed"
      class="textarea min-h-48"
      maxlength="50000"
    >
Prefix: ${content}
second line</textarea>
    <textarea
      id="unsafe-content"
      name="unsafe"
      class="textarea min-h-48"
      maxlength="50000"
    >
$unsafe{content}</textarea>
    @if(contentInvalid)
      <textarea
        id="conditional-content"
        name="conditional"
        class="textarea min-h-48 border-error"
      >
${content}</textarea>
    @endif
    <pre
      id="preformatted"
      class="whitespace-pre-wrap font-mono text-sm text-base-content/80"
    >
${content}</pre>
  </div>
</div>
