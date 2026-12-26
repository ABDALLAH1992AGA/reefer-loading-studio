import{a as e}from"./LoadingSimulator-MMhESLOH.js";import{k as i,l as a,m as l,n as d}from"./container-kit-DfpNCHzr.js";import"./index-C47-aP7R.js";import"./tools.pure-CzYY7b0u.js";import"./texture.pure-DVNgUINw.js";import"./baseTexture.polynomial.pure-CQQ8a-i9.js";import"./thinEngine-DS1LVH3r.js";import"./abstractEngine.cubeTexture.pure-CBUQ9W7D.js";import"./rgbdDecode.fragment-ebxHLseO.js";import"./postprocess.vertex-CbG-6Q8f.js";const r="colorPixelShader",n=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
#define VERTEXCOLOR
varying vec4 vColor;
#else
uniform vec4 color;
#endif
#include<clipPlaneFragmentDeclaration>
#include<fogFragmentDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
gl_FragColor=vColor;
#else
gl_FragColor=color;
#endif
#include<fogFragment>(color,gl_FragColor)
#define CUSTOM_FRAGMENT_MAIN_END
}`;e.ShadersStore[r]||(e.ShadersStore[r]=n);const t=[i,a,l,d];for(const o of t)e.IncludesShadersStore[o.name]||(e.IncludesShadersStore[o.name]=o.shader);const F={name:r,shader:n};export{F as colorPixelShader};
