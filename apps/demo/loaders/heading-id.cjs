// A heading's own id, as the pages write it (`### Styling the parts {#inline}`), in the form Fumadocs
// reads (`[#inline]`): MDX would take `{#inline}` for an expression. The file keeps its text.
module.exports = function headingId(source) {
  return source.replace(/^(#{1,6} .*) \{#([\w-]+)\}$/gm, "$1 [#$2]");
};
