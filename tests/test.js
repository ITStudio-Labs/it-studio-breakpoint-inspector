const {test}=require("node:test");const assert=require("node:assert/strict");const {widthValue,previewDocument}=require("../app.js");
test("clamps widths",()=>{assert.equal(widthValue(10),240);assert.equal(widthValue(9000),1920);});
test("handles bad input",()=>{assert.equal(widthValue("bad",390),390);assert.equal(widthValue("",768),768);});
test("rounds width",()=>assert.equal(widthValue(500.6),501));
test("restricts scripts and network assets",()=>{let doc=previewDocument("<h1>x</h1>");assert.ok(doc.includes("default-src 'none'"));assert.ok(doc.endsWith("<h1>x</h1>"));});
