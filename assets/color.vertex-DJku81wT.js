import{a as e}from"./LoadingSimulator-MMhESLOH.js";import{b as r,a as t,c as a,f as d,i as c,d as l,e as s,g as f,h as V,j as m,v as x}from"./container-kit-DfpNCHzr.js";import"./index-C47-aP7R.js";import"./tools.pure-CzYY7b0u.js";import"./texture.pure-DVNgUINw.js";import"./baseTexture.polynomial.pure-CQQ8a-i9.js";import"./thinEngine-DS1LVH3r.js";import"./abstractEngine.cubeTexture.pure-CBUQ9W7D.js";import"./rgbdDecode.fragment-ebxHLseO.js";import"./postprocess.vertex-CbG-6Q8f.js";const o="colorVertexShader",n=`attribute vec3 position;
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform mat4 view;
#endif
#include<instancesDeclaration>
uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*worldPos;} else {gl_Position=viewProjectionR*worldPos;}
#else
gl_Position=viewProjection*worldPos;
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`;e.ShadersStore[o]||(e.ShadersStore[o]=n);const u=[r,t,a,d,c,l,s,f,V,m,x];for(const i of u)e.IncludesShadersStore[i.name]||(e.IncludesShadersStore[i.name]=i.shader);const _={name:o,shader:n};export{_ as colorVertexShader};
