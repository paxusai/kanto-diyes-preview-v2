var Ve=Object.defineProperty;var Qe=(r,e,t)=>e in r?Ve(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var m=(r,e,t)=>Qe(r,typeof e!="symbol"?e+"":e,t);import{S as Le,B as We,M as z,a as Xe,P as ke,b as v,c as fe,O as $e,d as Be,F as Te,e as I,U as Y,V as S,W as j,H as q,N as je,C as Ue,f as D,g as w,A as ue,R as qe,h as Ye,i as Ke,L as Ze,j as Je,k as et,l as Ne,m as tt,n as st,o as it,p as Ge,G as O,q as ot,r as at,s as rt,t as nt,u as lt,D as Pe,I as ne,v as le,E as _e,Q as Re,w as ce,x as Ee,y as X,z as ze,J as Fe,K as ct,T as ht,X as ut,Y as ft,Z as H,_ as $,$ as dt,a0 as pt,a1 as mt,a2 as gt,a3 as Ae,a4 as De}from"./three-DrnS34GG.js";import{g as he}from"./gsap-AfXq_XMh.js";class vt extends Le{constructor(){super();const e=new We;e.deleteAttribute("uv");const t=new z({side:Xe}),s=new z,o=new ke(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const i=new v(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const a=new v(e,s);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const n=new v(e,s);n.position.set(-5.607,-.754,-.758),n.rotation.set(0,.994,0),n.scale.set(1.97,1.534,3.955),this.add(n);const c=new v(e,s);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const h=new v(e,s);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const u=new v(e,s);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const l=new v(e,s);l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),this.add(l);const p=new v(e,L(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const g=new v(e,L(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);const b=new v(e,L(17));b.position.set(14.904,12.198,-1.832),b.scale.set(.15,4.265,6.331),this.add(b);const C=new v(e,L(43));C.position.set(-.462,8.89,14.52),C.scale.set(4.38,5.441,.088),this.add(C);const R=new v(e,L(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,.1),this.add(R);const _=new v(e,L(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function L(r){const e=new fe;return e.color.setScalar(r),e}const Oe={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class B{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xt=new $e(-1,1,1,-1,0,1);class bt extends Be{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}}const wt=new bt;class de{constructor(e){this._mesh=new v(wt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Mt extends B{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof I?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Y.clone(e.uniforms),this.material=new I({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new de(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ie extends B{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const o=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,n;this.inverse?(a=0,n=1):(a=1,n=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),i.buffers.stencil.setFunc(o.ALWAYS,a,4294967295),i.buffers.stencil.setClear(n),i.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(o.EQUAL,1,4294967295),i.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),i.buffers.stencil.setLocked(!0)}}class St extends B{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ct{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new S);this._width=s.width,this._height=s.height,t=new j(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:q}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mt(Oe),this.copyPass.material.blending=je,this.clock=new Ue}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let o=0,i=this.passes.length;o<i;o++){const a=this.passes[o];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),a.needsSwap){if(s){const n=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Ie!==void 0&&(a instanceof Ie?s=!0:a instanceof St&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new S);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yt extends B{constructor(e,t,s=null,o=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new D}render(e,t,s){const o=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=o}}const Tt={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new D(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class k extends B{constructor(e,t,s,o){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new S(e.x,e.y):new S(256,256),this.clearColor=new D(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new j(i,a,{type:q}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const p=new j(i,a,{type:q});p.texture.name="UnrealBloomPass.h"+l,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const g=new j(i,a,{type:q});g.texture.name="UnrealBloomPass.v"+l,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),i=Math.round(i/2),a=Math.round(a/2)}const n=Tt;this.highPassUniforms=Y.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new I({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new S(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Oe;this.copyUniforms=Y.clone(u.uniforms),this.blendMaterial=new I({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ue,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new D,this.oldClearAlpha=1,this.basic=new fe,this.fsQuad=new de(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(s,o);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,o),this.renderTargetsVertical[i].setSize(s,o),this.separableBlurMaterials[i].uniforms.invSize.value=new S(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,t,s,o,i){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[c].uniforms.direction.value=k.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=k.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new I({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new S(.5,.5)},direction:{value:new S(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new I({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}k.BlurDirectionX=new S(1,0);k.BlurDirectionY=new S(0,1);const Pt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class _t extends B{constructor(){super();const e=Pt;this.uniforms=Y.clone(e.uniforms),this.material=new qe({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new de(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ye.getTransfer(this._outputColorSpace)===Ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ze?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Je?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===et?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ne?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===st&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function P(r=1){let e=r>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function F(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,{c:t,ctx:t.getContext("2d")}}function A(r,e=!0){const t=new it(r);return e&&(t.colorSpace=Ge),t.anisotropy=4,t.needsUpdate=!0,t}function Rt(){const r=P(7),{c:e,ctx:t}=F(512,256),s=t.createLinearGradient(0,0,0,256);s.addColorStop(0,"#3d7a21"),s.addColorStop(.55,"#5f952a"),s.addColorStop(1,"#a9bb3b"),t.fillStyle=s,t.fillRect(0,0,512,256);for(let a=0;a<420;a++)t.fillStyle=`rgba(${r()>.5?"190,200,70":"40,90,25"},${.05+r()*.08})`,t.beginPath(),t.ellipse(r()*512,r()*256,4+r()*22,3+r()*14,r()*3,0,Math.PI*2),t.fill();const{c:o,ctx:i}=F(512,256);i.fillStyle="#808080",i.fillRect(0,0,512,256);for(let a=0;a<5200;a++){const n=r()*512,c=r()*256,h=.6+r()*1.3;t.fillStyle=`rgba(20,45,10,${.18+r()*.2})`,t.beginPath(),t.arc(n,c,h,0,Math.PI*2),t.fill(),i.fillStyle=`rgba(0,0,0,${.35+r()*.4})`,i.beginPath(),i.arc(n,c,h,0,Math.PI*2),i.fill()}return{map:A(e),bump:A(o,!1)}}function Et(){const r=P(11),e=512,{c:t,ctx:s}=F(e,e),o=e/2,i=e/2-2;s.fillStyle="#4f8526",s.beginPath(),s.arc(o,o,i,0,Math.PI*2),s.fill(),s.fillStyle="#f3ead0",s.beginPath(),s.arc(o,o,i*.95,0,Math.PI*2),s.fill();const a=9;for(let n=0;n<a;n++){const c=n/a*Math.PI*2+.035,h=(n+1)/a*Math.PI*2-.035,u=s.createRadialGradient(o,o,i*.05,o,o,i*.86);u.addColorStop(0,"#ffcf5a"),u.addColorStop(.45,"#ffa51f"),u.addColorStop(1,"#ff9410"),s.fillStyle=u,s.beginPath(),s.moveTo(o+Math.cos((c+h)/2)*i*.08,o+Math.sin((c+h)/2)*i*.08),s.arc(o,o,i*.85,c,h),s.closePath(),s.fill();for(let l=0;l<70;l++){const p=c+r()*(h-c),g=i*(.14+r()*.68);s.save(),s.translate(o+Math.cos(p)*g,o+Math.sin(p)*g),s.rotate(p),s.fillStyle=`rgba(255,${225+r()*30},${140+r()*60},${.18+r()*.25})`,s.beginPath(),s.ellipse(0,0,6+r()*10,1.5+r()*2.5,0,0,Math.PI*2),s.fill(),s.restore()}}s.fillStyle="#f7efd8",s.beginPath(),s.arc(o,o,i*.075,0,Math.PI*2),s.fill();for(let n=0;n<3;n++){const c=r()*Math.PI*2;s.save(),s.translate(o+Math.cos(c)*i*.2,o+Math.sin(c)*i*.2),s.rotate(c),s.fillStyle="#efe2bd",s.beginPath(),s.ellipse(0,0,i*.07,i*.035,0,0,Math.PI*2),s.fill(),s.restore()}return A(t)}function zt(){const r=P(3),{c:e,ctx:t}=F(256,256),s=t.createLinearGradient(0,256,0,0);s.addColorStop(0,"#d9c3b6"),s.addColorStop(.35,"#efe4cf"),s.addColorStop(1,"#f6efdf"),t.fillStyle=s,t.fillRect(0,0,256,256);for(let o=0;o<90;o++){const i=r()*256;t.strokeStyle=r()>.75?`rgba(150,95,125,${.08+r()*.12})`:`rgba(170,150,115,${.1+r()*.15})`,t.lineWidth=.6+r()*1.6,t.beginPath(),t.moveTo(i,256),t.bezierCurveTo(i+r()*10-5,170,i+r()*10-5,90,i+r()*6-3,0),t.stroke()}return A(e)}function Ft(){const r=P(5),{c:e,ctx:t}=F(256,512),s=t.createLinearGradient(0,512,0,0);s.addColorStop(0,"#e6e2b8"),s.addColorStop(.3,"#b9c870"),s.addColorStop(1,"#5f8f2e"),t.fillStyle=s,t.fillRect(0,0,256,512);for(let a=0;a<220;a++){const n=r()*256;t.strokeStyle=`rgba(${r()>.5?"120,140,60":"250,245,215"},${.12+r()*.2})`,t.lineWidth=.5+r()*1.4,t.beginPath(),t.moveTo(n,0),t.lineTo(n+r()*4-2,512),t.stroke()}for(let a=0;a<5;a++){const n=60+r()*400;t.fillStyle="rgba(140,120,70,0.18)",t.fillRect(0,n,256,2+r()*3)}const{c:o,ctx:i}=F(256,256);for(let a=12;a>0;a--)i.fillStyle=a===12?"#9db457":a%2?"#f1ecd0":"#dcdcaa",i.beginPath(),i.arc(128,128,a/12*127,0,Math.PI*2),i.fill();return{side:A(e),cap:A(o)}}function At(){const r=P(21),e=512,t=1536,{c:s,ctx:o}=F(e,t),i=e/2,a=h=>(e/2-14)*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,h))),.55);o.beginPath();for(let h=0;h<=t;h+=8)o.lineTo(i-a(h/t)-r()*3,h);for(let h=t;h>=0;h-=8)o.lineTo(i+a(h/t)+r()*3,h);o.closePath();const n=o.createLinearGradient(0,0,e,0);n.addColorStop(0,"#2c5f28"),n.addColorStop(.45,"#3f8436"),n.addColorStop(.55,"#3f8436"),n.addColorStop(1,"#2a5a26"),o.fillStyle=n,o.fill(),o.save(),o.clip();for(let h=0;h<t;h+=4)o.strokeStyle=`rgba(185,220,130,${.1+r()*.14})`,o.lineWidth=1,o.beginPath(),o.moveTo(i,h),o.quadraticCurveTo(i-120,h-30,0,h-70),o.moveTo(i,h),o.quadraticCurveTo(i+120,h-30,e,h-70),o.stroke();for(let h=0;h<260;h++)o.fillStyle=`rgba(${r()>.5?"20,50,15":"120,170,70"},${.05+r()*.06})`,o.beginPath(),o.ellipse(r()*e,r()*t,10+r()*40,30+r()*90,0,0,Math.PI*2),o.fill();o.restore();const c=o.createLinearGradient(i-10,0,i+10,0);c.addColorStop(0,"#8fa64e"),c.addColorStop(.5,"#d0d48a"),c.addColorStop(1,"#8fa64e"),o.fillStyle=c,o.fillRect(i-9,0,18,t),o.strokeStyle="rgba(120,96,40,0.65)",o.lineWidth=5,o.stroke(),o.globalCompositeOperation="destination-out";for(let h=0;h<7;h++){const u=200+r()*(t-400),l=r()>.5?1:-1;o.lineWidth=2+r()*2,o.beginPath(),o.moveTo(i+l*(e/2),u-70),o.quadraticCurveTo(i+l*120,u-30,i+l*(30+r()*60),u-6),o.stroke()}return o.globalCompositeOperation="source-over",A(s)}function Dt(){const r=P(9),{c:e,ctx:t}=F(256,256);for(let o=0;o<26;o++){const i=128+(r()-.5)*110,a=128+(r()-.5)*110,n=30+r()*60,c=t.createRadialGradient(i,a,0,i,a,n);c.addColorStop(0,`rgba(255,255,255,${.1+r()*.12})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(0,0,256,256)}t.globalCompositeOperation="destination-in";const s=t.createRadialGradient(128,128,20,128,128,126);return s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(0,0,256,256),A(e)}function It(r="rgba(255,110,40,1)"){const{c:e,ctx:t}=F(256,256),s=t.createRadialGradient(128,128,0,128,128,128);return s.addColorStop(0,r),s.addColorStop(.4,"rgba(200,60,15,0.35)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(0,0,256,256),A(e)}const Lt=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;class Ot{constructor(e,t){m(this,"container");m(this,"renderer");m(this,"scene",new Le);m(this,"camera");m(this,"composer",null);m(this,"bloom",null);m(this,"clock",new Ue);m(this,"raf",0);m(this,"active",!1);m(this,"low");m(this,"reduced");m(this,"onFirstFrame");m(this,"firstFrameDone",!1);m(this,"floaters",[]);m(this,"floatGroup",new O);m(this,"coalUniforms",{uTime:{value:0},uHeat:{value:.15}});m(this,"emberMat");m(this,"smoke",[]);m(this,"lights",[]);m(this,"disposables",[]);m(this,"pointer",new S);m(this,"pointerSmooth",new S);m(this,"scroll",0);m(this,"scrollSmooth",0);m(this,"intro",{cam:0,ignite:0});m(this,"layoutScale",1);m(this,"camStart",new w(0,-.4,5.2));m(this,"camEnd",new w(0,.9,9.6));m(this,"lookStart",new w(0,-1.5,0));m(this,"lookEnd",new w(0,.35,0));m(this,"look",new w);m(this,"resizeObs");m(this,"onPointer",e=>{this.pointer.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight*2-1))});m(this,"onVisibility",()=>{document.hidden?this.stopLoop():this.active&&this.startLoop()});m(this,"elapsed",0);this.container=e,this.reduced=t.reducedMotion,this.onFirstFrame=t.onFirstFrame,this.low=window.matchMedia("(max-width: 820px)").matches||(navigator.hardwareConcurrency??8)<=4,this.renderer=new ot({antialias:!this.low,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.low?1.5:2)),this.renderer.setClearColor(854793,1),this.renderer.toneMapping=Ne,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=Ge,this.renderer.domElement.setAttribute("aria-hidden","true"),this.renderer.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",e.appendChild(this.renderer.domElement),this.camera=new at(35,1,.1,60),this.scene.fog=new rt(854793,.042);const s=new nt(this.renderer),o=s.fromScene(new vt,.04);this.scene.environment=o.texture,this.scene.environmentIntensity=.14,this.disposables.push(o,s),this.buildLights(),this.buildCoals(),this.buildGrate(),this.buildLeaves(),this.buildEmbers(),this.buildSmoke(),this.buildIngredients(),this.scene.add(this.floatGroup),this.low||(this.composer=new Ct(this.renderer),this.composer.addPass(new yt(this.scene,this.camera)),this.bloom=new k(new S(512,512),.8,.55,.8),this.composer.addPass(this.bloom),this.composer.addPass(new _t));const i=new D(this.composer?2104087:854793);this.scene.background=i,this.scene.fog.color.set(this.composer?2104087:1446416),this.reduced&&(this.intro.cam=1,this.intro.ignite=1,this.floaters.forEach(a=>a.userData.appear=1)),this.resize(),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(e),window.addEventListener("pointermove",this.onPointer,{passive:!0}),document.addEventListener("visibilitychange",this.onVisibility)}buildLights(){this.scene.add(new lt(3358814,5905672,.22));const e=new Pe(16766638,1.1);e.position.set(-4,5,6),this.scene.add(e);const t=new Pe(8823551,1.6);t.position.set(3,4,-6),this.scene.add(t),[[0,-1.55,.8,16734751,70],[-3.4,-1.45,-.6,16742954,40],[3.4,-1.5,.2,16737312,40]].forEach(([o,i,a,n,c],h)=>{const u=new ke(n,c,16,2);u.position.set(o,i,a),this.scene.add(u),this.lights.push({light:u,base:c,seed:h*13.7})})}buildCoals(){const e=P(42),t=[0,1,2].map(l=>{const p=new ne(.24,2),g=p.attributes.position,b=new w;for(let C=0;C<g.count;C++){b.fromBufferAttribute(g,C);const R=Math.sin(b.x*9+l*3.1)*Math.sin(b.y*11+l)*Math.sin(b.z*8+l*1.7)*.5+Math.sin(b.x*23+b.z*17+l)*.12;b.multiplyScalar(1+R*.55),b.y*=.62,g.setXYZ(C,b.x,b.y,b.z)}return p.computeVertexNormals(),this.disposables.push(p),p}),s=new z({color:1775638,roughness:.96,metalness:0,flatShading:!0});s.onBeforeCompile=l=>{l.uniforms.uTime=this.coalUniforms.uTime,l.uniforms.uHeat=this.coalUniforms.uHeat,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCoal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
           vCoal = position * 9.0;
           #ifdef USE_INSTANCING
             vCoal += instanceMatrix[3].xyz * 3.1;
           #endif`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCoal;
uniform float uTime;
uniform float uHeat;
${Lt}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
           float n1 = snoise(vCoal + vec3(0.0, uTime * 0.07, uTime * 0.03));
           float n2 = snoise(vCoal * 2.3 + 11.0);
           float zone = smoothstep(-0.35, 0.6, snoise(vCoal * 0.18 + vec3(uTime * 0.05)));
           float ridge = 1.0 - abs(n1);
           float crack = smoothstep(0.9, 0.995, ridge) * (0.55 + 0.45 * smoothstep(-0.2, 0.6, n2));
           float bed = smoothstep(0.35, 1.0, n2) * 0.18;
           float breathe = 0.72 + 0.28 * sin(uTime * 0.9 + vCoal.x * 0.4 + vCoal.z * 0.3);
           float heat = clamp((crack + bed) * zone * breathe, 0.0, 1.0) * uHeat;
           vec3 glow = mix(vec3(0.7, 0.07, 0.01), vec3(1.0, 0.5, 0.12), smoothstep(0.1, 0.8, heat));
           totalEmissiveRadiance += glow * heat * 5.0;
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.32, 0.3, 0.28), smoothstep(0.55, 0.9, snoise(vCoal * 3.1)) * 0.6);`)},this.disposables.push(s);const o=this.low?46:90,i=Math.ceil(o/t.length),a=new ce,n=new Re,c=new _e;t.forEach(l=>{const p=new le(l,s,i);for(let g=0;g<i;g++){const b=(e()-.5)*12,C=-3.6+e()*6,R=-2.05+e()*.18;c.set(e()*6,e()*6,e()*6),n.setFromEuler(c);const _=.7+e()*.9;a.compose(new w(b,R,C),n,new w(_,_*(.8+e()*.4),_)),p.setMatrixAt(g,a)}this.scene.add(p)});const h=It(),u=new v(new Ee(16,9),new fe({map:h,transparent:!0,blending:ue,depthWrite:!1,opacity:.42,fog:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,-2.15,-.5),this.scene.add(u),this.disposables.push(h,u.geometry,u.material)}buildGrate(){const e=new X(.028,.028,13,10);e.rotateZ(Math.PI/2);const t=new z({color:1446673,metalness:.75,roughness:.55,emissive:2754560,emissiveIntensity:.35}),s=15,o=new le(e,t,s),i=new ce;for(let a=0;a<s;a++)i.makeTranslation(0,-1.66,-3.6+a*.4),o.setMatrixAt(a,i);this.scene.add(o),this.disposables.push(e,t)}buildLeaves(){const e=At(),t=new z({map:e,side:ze,alphaTest:.5,roughness:.62,metalness:0,envMapIntensity:.25,color:7307110}),s=(a,n)=>{const c=new Ee(a,n,24,64),h=c.attributes.position;for(let u=0;u<h.count;u++){const l=h.getX(u),p=h.getY(u),g=l/(a/2),b=p/(n/2);h.setZ(u,-g*g*.35+Math.sin(b*1.4)*.35+Math.sin(g*6+b*3)*.02)}return c.computeVertexNormals(),this.disposables.push(c),c},o=new v(s(2.4,7.2),t);o.position.set(7.6,1.4,-7.5),o.rotation.set(-.3,.45,-.95);const i=new v(s(2.1,6.4),t);i.position.set(-7.4,.6,-7.2),i.rotation.set(-.25,-.45,.9),this.scene.add(o,i),this.disposables.push(e,t)}buildEmbers(){const e=this.low?200:560,t=P(77),s=new Be,o=new Float32Array(e*3),i=new Float32Array(e*4);for(let n=0;n<e;n++)i.set([t(),t(),t(),t()],n*4);s.setAttribute("position",new Fe(o,3)),s.setAttribute("aSeed",new Fe(i,4)),s.boundingSphere=new ct(new w(0,1,0),20),this.emberMat=new I({transparent:!0,depthWrite:!1,blending:ue,uniforms:{uTime:{value:0},uHeat:{value:0},uSize:{value:this.low?11:13},uPR:{value:this.renderer.getPixelRatio()},uLift:{value:0}},vertexShader:`
        attribute vec4 aSeed;
        uniform float uTime; uniform float uSize; uniform float uPR; uniform float uLift;
        varying float vLife; varying float vFlick;
        void main(){
          float H = 7.5;
          float speed = 0.35 + aSeed.x * 0.95 + uLift * 0.8;
          float life = fract(aSeed.y + uTime * speed / H);
          vec3 p;
          p.y = -1.7 + life * H;
          float sway = sin(uTime * (0.7 + aSeed.z * 1.6) + aSeed.w * 6.2831) * 0.45 * life;
          p.x = (aSeed.z - 0.5) * 12.0 + sway + sin(life * 5.0 + aSeed.x * 10.0) * 0.3;
          p.z = -3.4 + aSeed.w * 5.6 + cos(uTime * 0.6 + aSeed.y * 6.0) * 0.25 * life;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float s = uSize * (0.35 + aSeed.x * aSeed.x * 1.1) * (1.0 - life * 0.55);
          gl_PointSize = s * uPR * (8.0 / -mv.z);
          vLife = life;
          vFlick = 0.55 + 0.45 * sin(uTime * (7.0 + aSeed.z * 14.0) + aSeed.w * 30.0);
        }`,fragmentShader:`
        uniform float uHeat;
        varying float vLife; varying float vFlick;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = pow(smoothstep(0.5, 0.0, d), 2.4);
          vec3 hot = vec3(1.0, 0.86, 0.6);
          vec3 warm = vec3(1.0, 0.42, 0.09);
          vec3 cool = vec3(0.55, 0.07, 0.02);
          vec3 col = mix(hot, warm, smoothstep(0.0, 0.35, vLife));
          col = mix(col, cool, smoothstep(0.45, 1.0, vLife));
          float fade = smoothstep(0.0, 0.06, vLife) * (1.0 - smoothstep(0.65, 1.0, vLife));
          gl_FragColor = vec4(col * (0.6 + vFlick) * 1.7, a * fade * uHeat);
        }`});const a=new ht(s,this.emberMat);a.frustumCulled=!1,this.scene.add(a),this.disposables.push(s,this.emberMat)}buildSmoke(){const e=Dt(),t=P(5),s=this.low?6:10;for(let o=0;o<s;o++){const i=new ut({map:e,color:7035466,transparent:!0,depthWrite:!1,opacity:0,fog:!0}),a=new ft(i);a.userData={life:t(),x:(t()-.5)*9,z:-3+t()*3.5,speed:.03+t()*.035,rot:(t()-.5)*.3,max:.025+t()*.045},this.smoke.push(a),this.scene.add(a),this.disposables.push(i)}this.disposables.push(e)}addFloater(e,t,s,o,i,a){const n=P(a),c=e;c.userData={base:new w(t,s,o),baseX:t,spin:new w((n()-.5)*.5,(n()-.5)*.6,(n()-.5)*.4),amp:.08+n()*.14,speed:.4+n()*.5,phase:n()*Math.PI*2,parallax:.25+(o+3)*.12,appear:0,scale:i},c.rotation.set(n()*6,n()*6,n()*6),c.position.set(t,s,o),c.scale.setScalar(1e-4),this.floatGroup.add(c),this.floaters.push(c)}buildIngredients(){const e=Rt(),t=Et(),s=zt(),o=Ft();this.disposables.push(e.map,e.bump,t,s,o.side,o.cap);const i=new H({map:e.map,bumpMap:e.bump,bumpScale:1.2,roughness:.42,clearcoat:.6,clearcoatRoughness:.35}),a=new H({map:t,emissiveMap:t,emissive:new D(16747040),emissiveIntensity:.18,roughness:.28,clearcoat:1,clearcoatRoughness:.12,side:ze}),n=new H({color:12063242,roughness:.22,clearcoat:1,clearcoatRoughness:.08,sheen:.4,sheenColor:new D(16732208)}),c=new z({color:15320986,roughness:.6}),h=new z({color:5073698,roughness:.6}),u=new H({map:s,roughness:.5,sheen:.6,sheenColor:new D(16777215),clearcoat:.25}),l=new z({map:o.side,roughness:.55}),p=new z({map:o.cap,roughness:.65}),g=new H({color:11018508,roughness:.35,clearcoat:.7,clearcoatRoughness:.2}),b=new z({color:2759959,roughness:.85,bumpMap:e.bump,bumpScale:3});this.disposables.push(i,a,n,c,h,u,l,p,g,b);const C=.34,R=new $(C,56,28,0,Math.PI*2,0,Math.PI/2),_=new dt(C*.995,64);_.rotateX(Math.PI/2);const K=new $(C*.86,48,32);K.scale(1,.92,1);const pe=new X(.02,.028,.05,8),V=new pt,Z=new mt;for(let d=0;d<=64;d++){const f=d/64*Math.PI*2,x=1+Math.sin(f*5)*.04,T=Math.cos(f)*.13*x,E=Math.sin(f)*.12*x;d===0?V.moveTo(T,E):V.lineTo(T,E);const M=Math.cos(f)*.092*x,G=Math.sin(f)*.082*x;d===0?Z.moveTo(M,G):Z.lineTo(M,G)}V.holes.push(Z);const J=new gt(V,{depth:.035,bevelEnabled:!0,bevelThickness:.008,bevelSize:.007,bevelSegments:2,curveSegments:48});J.center();const ee=new $(.022,10,8);ee.scale(1,.45,.8);const me=[];for(let d=0;d<=24;d++){const f=d/24,x=f<.92?.072*Math.pow(Math.sin(f/.92*Math.PI*.5),.75):.072*Math.cos((f-.92)/.08*Math.PI*.42);me.push(new S(Math.max(x,.002),f*1.05))}const U=new Ae(me,28);{const d=U.attributes.position;for(let f=0;f<d.count;f++){const x=d.getY(f);d.setX(f,d.getX(f)+.28*Math.pow(1-x/1.05,2))}U.computeVertexNormals(),U.translate(0,-.52,0)}const te=new X(.014,.02,.2,8);te.translate(0,.62,0);const Q=new $(.06,16,10);Q.scale(1,.5,1),Q.translate(0,.52,0);const ge=[];for(let d=0;d<=26;d++){const f=d/26;ge.push(new S(Math.max(.002,.13*Math.pow(Math.sin(Math.PI*f),.85)*(1-.42*f)),f*.46))}const N=new Ae(ge,32);{const d=N.attributes.position;for(let f=0;f<d.count;f++){let x=d.getX(f);const T=d.getY(f);x<0&&(x*=.45),d.setX(f,x+.09*Math.pow((T-.23)/.23,2)-.04),d.setZ(f,d.getZ(f)*.82)}N.computeVertexNormals(),N.translate(0,-.23,0)}const ve=new X(.062,.074,1.5,32),xe=new ne(.034,2),be=new ne(.036,0);this.disposables.push(R,_,K,pe,J,ee,U,te,Q,N,ve,xe,be);const se=()=>{const d=new O;return d.add(new v(R,i),new v(_,a)),d},ie=()=>{const d=new O,f=new v(pe,h);return f.position.y=C*.8,d.add(new v(K,i),f),d},He=d=>{const f=P(d),x=new O;x.add(new v(J,n));for(let T=0;T<4+Math.floor(f()*3);T++){const E=new v(ee,c),M=f()*Math.PI*2;E.position.set(Math.cos(M)*.04,Math.sin(M)*.035,(f()-.5)*.02),E.rotation.set(f()*3,f()*3,M),x.add(E)}return x},we=()=>{const d=new O;return d.add(new v(U,n),new v(te,h),new v(Q,h)),d},oe=()=>new v(N,u),Me=()=>new v(ve,[l,p,p]),Se=(d,f,x,T,E)=>{const M=P(E),G=new le(d,f,x),Ce=new ce,ye=new Re;for(let ae=0;ae<x;ae++){ye.setFromEuler(new _e(M()*6,M()*6,M()*6));const re=.7+M()*.6;Ce.compose(new w((M()-.5)*T,(M()-.5)*T*.6,(M()-.5)*T*.6),ye,new w(re,re*(.7+M()*.4),re*(.8+M()*.3))),G.setMatrixAt(ae,Ce)}return G};let W=100;const y=(d,f,x,T,E)=>this.addFloater(d,f,x,T,E,W++);y(se(),-3.9,1.65,.7,1.2),y(se(),3.7,-.45,1.5,1.05),y(se(),1.4,2.95,-2.6,.85),y(ie(),4.4,2,-1.1,.95),y(ie(),-2.8,-1,2.1,.8),y(ie(),-1.2,3.2,-3.4,.8),[[-1.95,2.5,.45],[1.95,2.35,-.35],[4.7,.65,-.55],[-4.7,.05,-.35],[.35,-1.2,2.45],[-.85,3.05,-1.4],[2.95,-1.25,2.25],[-3.2,2.9,-1]].forEach(([d,f,x])=>y(He(W*3),d,f,x,1.25)),y(we(),-4.5,-.85,.3,1.25),y(we(),3.3,3,-2.1,1.1),y(oe(),2.35,-1,1.85,1.15),y(oe(),-1.45,-1.25,1.65,1),y(oe(),5,-.9,.25,1.05),y(Me(),-3.2,2.95,-2.1,1),y(Me(),4,3.2,-3.1,.95),[[1,-.95,1.3,"a"],[-2.4,1,1.2,"a"],[3,1.1,.9,"a"],[-.5,2.8,-.6,"a"],[-3.6,-.3,1.4,"p"],[2.2,2.6,.4,"p"],[0,-1.4,.6,"p"]].forEach(([d,f,x,T])=>y(T==="a"?Se(be,g,9,.55,W*5):Se(xe,b,7,.6,W*7),d,f,x,1))}resize(){var o,i;const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),(o=this.composer)==null||o.setSize(e,t),(i=this.bloom)==null||i.resolution.set(e/2,t/2);const s=e/t;this.camera.aspect=s,this.camera.fov=s<.8?46:s<1.2?40:35,this.camera.updateProjectionMatrix(),this.layoutScale=De.clamp(s/1.75,.42,1.05),this.floaters.forEach(a=>a.userData.base.x=a.userData.baseX*this.layoutScale),this.active||this.renderFrame(0)}playIntro(){if(this.reduced)return;const e=he.timeline();e.to(this.intro,{ignite:1,duration:2.4,ease:"power2.inOut"},0),e.to(this.intro,{cam:1,duration:3.4,ease:"power3.inOut"},.1);const t=[...this.floaters].sort((s,o)=>o.userData.base.z-s.userData.base.z);e.to(t.map(s=>s.userData),{appear:1,duration:1.6,ease:"back.out(1.6)",stagger:{each:.035,from:"random"}},.9)}setScroll(e){this.scroll=De.clamp(e,0,1)}setActive(e){this.active=e,e&&!document.hidden?this.startLoop():this.stopLoop()}startLoop(){if(this.raf)return;this.clock.getDelta();const e=()=>{this.raf=requestAnimationFrame(e),this.renderFrame(Math.min(this.clock.getDelta(),.05))};this.raf=requestAnimationFrame(e)}stopLoop(){cancelAnimationFrame(this.raf),this.raf=0}renderFrame(e){var h;const t=this.reduced?.25:1;this.elapsed+=e*t;const s=this.elapsed,o=this.intro.ignite;this.pointerSmooth.lerp(this.reduced?new S:this.pointer,1-Math.pow(.04,e)),this.scrollSmooth+=(this.scroll-this.scrollSmooth)*(1-Math.pow(.02,e));const i=this.reduced?0:this.scrollSmooth;this.coalUniforms.uTime.value=s,this.coalUniforms.uHeat.value=.12+o*.88+i*.3,this.emberMat.uniforms.uTime.value=s,this.emberMat.uniforms.uHeat.value=o*(1-i*.4),this.emberMat.uniforms.uLift.value=i,this.lights.forEach(({light:u,base:l,seed:p})=>{const g=.82+Math.sin(s*7.3+p)*.06+Math.sin(s*13.1+p*2)*.05+Math.sin(s*2.1+p)*.07;u.intensity=l*(.08+o*.92)*g}),this.smoke.forEach(u=>{const l=u.userData;l.life=(l.life+e*t*l.speed)%1;const p=l.life;u.position.set(l.x*this.layoutScale+Math.sin(p*3+l.x)*.6,-1.4+p*6.2,l.z),u.scale.setScalar(2.2+p*5);const g=u.material;g.opacity=Math.sin(Math.PI*p)*(1-p*.6)*l.max*o*(1+i*1.2),g.rotation+=l.rot*e*t});const a=this.pointerSmooth.x,n=this.pointerSmooth.y;this.floaters.forEach(u=>{const l=u.userData,p=Math.sin(s*l.speed+l.phase),g=1+i*.9;u.position.set(l.base.x*g+a*l.parallax*.35,l.base.y+p*l.amp+i*(l.base.y>.8?1.4:-.6)+(1-l.appear)*-.6+n*l.parallax*.18,l.base.z+i*1.2),u.rotation.x+=l.spin.x*e*t,u.rotation.y+=l.spin.y*e*t,u.rotation.z+=l.spin.z*e*t,u.scale.setScalar(Math.max(1e-4,l.scale*l.appear))}),this.floatGroup.rotation.y=a*.06+i*.25,this.floatGroup.rotation.x=-n*.03;const c=this.intro.cam;this.camera.position.lerpVectors(this.camStart,this.camEnd,c),this.camera.position.x+=a*.55,this.camera.position.y+=n*.28+i*1.6,this.camera.position.z-=i*3.4,this.look.lerpVectors(this.lookStart,this.lookEnd,c),this.look.y+=i*1.2,this.camera.lookAt(this.look),this.composer?this.composer.render(e):this.renderer.render(this.scene,this.camera),this.firstFrameDone||(this.firstFrameDone=!0,(h=this.onFirstFrame)==null||h.call(this))}dispose(){var e;this.stopLoop(),this.resizeObs.disconnect(),window.removeEventListener("pointermove",this.onPointer),document.removeEventListener("visibilitychange",this.onVisibility),he.killTweensOf(this.intro),he.killTweensOf(this.floaters.map(t=>t.userData)),this.disposables.forEach(t=>t.dispose()),(e=this.composer)==null||e.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function Ht(){try{const r=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(r.getContext("webgl2")||r.getContext("webgl")))}catch{return!1}}export{Ot as EmberScene,Ht as webglAvailable};
