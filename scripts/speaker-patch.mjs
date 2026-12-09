import ts from 'typescript';
export function patchSpeaker(source){
 const ast=ts.createSourceFile('engine.js',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS); const edits=[];
 function visit(n){
 if(ts.isPropertyAssignment(n)&&['sid','"sid"',"'sid'"].includes(n.name.getText(ast))){const v=n.initializer;if(ts.isNewExpression(v)&&v.arguments?.length>=2&&ts.isStringLiteral(v.arguments[0])&&v.arguments[0].text==='int64'&&ts.isArrayLiteralExpression(v.arguments[1])&&v.arguments[1].elements.length===1){const a=v.arguments[1];edits.push([a.getStart(ast),a.end,'[globalThis.__lttSpeakerId ?? 0]']);}}
 ts.forEachChild(n,visit);
 }visit(ast); for(const [a,b,r] of edits.reverse())source=source.slice(0,a)+r+source.slice(b);return {source,count:edits.length};
}
