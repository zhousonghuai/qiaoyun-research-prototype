(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,50265,e=>{"use strict";var t=e.i(11334),s=e.i(43447),r=e.i(3626),a=e.i(74831),n=e.i(5089);let i={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},o={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},l=s.forwardRef(({scale:e=10,frames:l=1/0,opacity:c=1,width:d=1,height:h=1,blur:u=1,near:m=0,far:f=10,resolution:p=512,smooth:x=!0,color:g="#000000",depthWrite:j=!1,renderOrder:v,...y},w)=>{let b,S,M=s.useRef(null),A=(0,a.useThree)(e=>e.scene),C=(0,a.useThree)(e=>e.gl),E=s.useRef(null);d*=Array.isArray(e)?e[0]:e||1,h*=Array.isArray(e)?e[1]:e||1;let[U,z,L,P,D,G,_]=s.useMemo(()=>{let e=new r.WebGLRenderTarget(p,p),t=new r.WebGLRenderTarget(p,p);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let s=new r.PlaneGeometry(d,h).rotateX(Math.PI/2),a=new r.Mesh(s),n=new r.MeshDepthMaterial;n.depthTest=n.depthWrite=!1,n.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new r.Color(g)}},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};let l=new r.ShaderMaterial(i),c=new r.ShaderMaterial(o);return c.depthTest=l.depthTest=!1,[e,s,n,a,l,c,t]},[p,d,h,e,g]),N=e=>{P.visible=!0,P.material=D,D.uniforms.tDiffuse.value=U.texture,D.uniforms.h.value=e/256,C.setRenderTarget(_),C.render(P,E.current),P.material=G,G.uniforms.tDiffuse.value=_.texture,G.uniforms.v.value=e/256,C.setRenderTarget(U),C.render(P,E.current),P.visible=!1},R=0;return(0,n.useFrame)(()=>{E.current&&(l===1/0||R<l)&&(R++,b=A.background,S=A.overrideMaterial,M.current.visible=!1,A.background=null,A.overrideMaterial=L,C.setRenderTarget(U),C.render(A,E.current),N(u),x&&N(.4*u),C.setRenderTarget(null),M.current.visible=!0,A.overrideMaterial=S,A.background=b)}),s.useImperativeHandle(w,()=>M.current,[]),s.createElement("group",(0,t.default)({"rotation-x":Math.PI/2},y,{ref:M}),s.createElement("mesh",{renderOrder:v,geometry:z,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},s.createElement("meshBasicMaterial",{transparent:!0,map:U.texture,opacity:c,depthWrite:j})),s.createElement("orthographicCamera",{ref:E,args:[-d/2,d/2,h/2,-h/2,m,f]}))});e.s(["ContactShadows",()=>l],50265)},79318,e=>{"use strict";let t,s,r;var a=e.i(83638),n=e.i(43447),i=e.i(75723),o=e.i(5089),l=e.i(74831),c=e.i(48871),d=e.i(57470),h=e.i(11334),u=e.i(3626),m=u,f=u;let p=new f.Box3,x=new f.Vector3;class g extends f.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new f.Float32BufferAttribute([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new f.Float32BufferAttribute([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,s=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),s.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let s=new f.InstancedInterleavedBuffer(t,6,1);return this.setAttribute("instanceStart",new f.InterleavedBufferAttribute(s,3,0)),this.setAttribute("instanceEnd",new f.InterleavedBufferAttribute(s,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let s;e instanceof Float32Array?s=e:Array.isArray(e)&&(s=new Float32Array(e));let r=new f.InstancedInterleavedBuffer(s,2*t,1);return this.setAttribute("instanceColorStart",new f.InterleavedBufferAttribute(r,t,0)),this.setAttribute("instanceColorEnd",new f.InterleavedBufferAttribute(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new f.WireframeGeometry(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new f.Box3);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),p.setFromBufferAttribute(t),this.boundingBox.union(p))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new f.Sphere),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let s=this.boundingSphere.center;this.boundingBox.getCenter(s);let r=0;for(let a=0,n=e.count;a<n;a++)x.fromBufferAttribute(e,a),r=Math.max(r,s.distanceToSquared(x)),x.fromBufferAttribute(t,a),r=Math.max(r,s.distanceToSquared(x));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var j=u,v=e.i(46442);let y=parseInt(u.REVISION.replace(/\D+/g,""));class w extends j.ShaderMaterial{constructor(e){super({type:"LineMaterial",uniforms:j.UniformsUtils.clone(j.UniformsUtils.merge([v.UniformsLib.common,v.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new j.Vector2(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${y>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let b=y>=125?"uv1":"uv2",S=new m.Vector4,M=new m.Vector3,A=new m.Vector3,C=new m.Vector4,E=new m.Vector4,U=new m.Vector4,z=new m.Vector3,L=new m.Matrix4,P=new m.Line3,D=new m.Vector3,G=new m.Box3,_=new m.Sphere,N=new m.Vector4;function R(e,t,r){return N.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),N.multiplyScalar(1/N.w),N.x=s/r.width,N.y=s/r.height,N.applyMatrix4(e.projectionMatrixInverse),N.multiplyScalar(1/N.w),Math.abs(Math.max(N.x,N.y))}class I extends m.Mesh{constructor(e=new g,t=new w({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,s=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,a=0,n=t.count;e<n;e++,a+=2)M.fromBufferAttribute(t,e),A.fromBufferAttribute(s,e),r[a]=0===a?0:r[a-1],r[a+1]=r[a]+M.distanceTo(A);let a=new m.InstancedInterleavedBuffer(r,2,1);return e.setAttribute("instanceDistanceStart",new m.InterleavedBufferAttribute(a,1,0)),e.setAttribute("instanceDistanceEnd",new m.InterleavedBufferAttribute(a,1,1)),this}raycast(e,r){let a,n,i=this.material.worldUnits,o=e.camera;null!==o||i||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let l=void 0!==e.params.Line2&&e.params.Line2.threshold||0;t=e.ray;let c=this.matrixWorld,d=this.geometry,h=this.material;if(s=h.linewidth+l,null===d.boundingSphere&&d.computeBoundingSphere(),_.copy(d.boundingSphere).applyMatrix4(c),i)a=.5*s;else{let e=Math.max(o.near,_.distanceToPoint(t.origin));a=R(o,e,h.resolution)}if(_.radius+=a,!1!==t.intersectsSphere(_)){if(null===d.boundingBox&&d.computeBoundingBox(),G.copy(d.boundingBox).applyMatrix4(c),i)n=.5*s;else{let e=Math.max(o.near,G.distanceToPoint(t.origin));n=R(o,e,h.resolution)}G.expandByScalar(n),!1!==t.intersectsBox(G)&&(i?function(e,r){let a=e.matrixWorld,n=e.geometry,i=n.attributes.instanceStart,o=n.attributes.instanceEnd,l=Math.min(n.instanceCount,i.count);for(let n=0;n<l;n++){P.start.fromBufferAttribute(i,n),P.end.fromBufferAttribute(o,n),P.applyMatrix4(a);let l=new m.Vector3,c=new m.Vector3;t.distanceSqToSegment(P.start,P.end,c,l),c.distanceTo(l)<.5*s&&r.push({point:c,pointOnLine:l,distance:t.origin.distanceTo(c),object:e,face:null,faceIndex:n,uv:null,[b]:null})}}(this,r):function(e,r,a){let n=r.projectionMatrix,i=e.material.resolution,o=e.matrixWorld,l=e.geometry,c=l.attributes.instanceStart,d=l.attributes.instanceEnd,h=Math.min(l.instanceCount,c.count),u=-r.near;t.at(1,U),U.w=1,U.applyMatrix4(r.matrixWorldInverse),U.applyMatrix4(n),U.multiplyScalar(1/U.w),U.x*=i.x/2,U.y*=i.y/2,U.z=0,z.copy(U),L.multiplyMatrices(r.matrixWorldInverse,o);for(let r=0;r<h;r++){if(C.fromBufferAttribute(c,r),E.fromBufferAttribute(d,r),C.w=1,E.w=1,C.applyMatrix4(L),E.applyMatrix4(L),C.z>u&&E.z>u)continue;if(C.z>u){let e=C.z-E.z,t=(C.z-u)/e;C.lerp(E,t)}else if(E.z>u){let e=E.z-C.z,t=(E.z-u)/e;E.lerp(C,t)}C.applyMatrix4(n),E.applyMatrix4(n),C.multiplyScalar(1/C.w),E.multiplyScalar(1/E.w),C.x*=i.x/2,C.y*=i.y/2,E.x*=i.x/2,E.y*=i.y/2,P.start.copy(C),P.start.z=0,P.end.copy(E),P.end.z=0;let l=P.closestPointToPointParameter(z,!0);P.at(l,D);let h=m.MathUtils.lerp(C.z,E.z,l),f=h>=-1&&h<=1,p=z.distanceTo(D)<.5*s;if(f&&p){P.start.fromBufferAttribute(c,r),P.end.fromBufferAttribute(d,r),P.start.applyMatrix4(o),P.end.applyMatrix4(o);let s=new m.Vector3,n=new m.Vector3;t.distanceSqToSegment(P.start,P.end,n,s),a.push({point:n,pointOnLine:s,distance:t.origin.distanceTo(n),object:e,face:null,faceIndex:r,uv:null,[b]:null})}}}(this,o,r))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(S),this.material.uniforms.resolution.value.set(S.z,S.w))}}class T extends g{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,s=new Float32Array(2*t);for(let r=0;r<t;r+=3)s[2*r]=e[r],s[2*r+1]=e[r+1],s[2*r+2]=e[r+2],s[2*r+3]=e[r+3],s[2*r+4]=e[r+4],s[2*r+5]=e[r+5];return super.setPositions(s),this}setColors(e,t=3){let s=e.length-t,r=new Float32Array(2*s);if(3===t)for(let a=0;a<s;a+=t)r[2*a]=e[a],r[2*a+1]=e[a+1],r[2*a+2]=e[a+2],r[2*a+3]=e[a+3],r[2*a+4]=e[a+4],r[2*a+5]=e[a+5];else for(let a=0;a<s;a+=t)r[2*a]=e[a],r[2*a+1]=e[a+1],r[2*a+2]=e[a+2],r[2*a+3]=e[a+3],r[2*a+4]=e[a+4],r[2*a+5]=e[a+5],r[2*a+6]=e[a+6],r[2*a+7]=e[a+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class k extends I{constructor(e=new T,t=new w({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let B=n.forwardRef(function({points:e,color:t=0xffffff,vertexColors:s,linewidth:r,lineWidth:a,segments:i,dashed:o,...c},d){var m,f;let p=(0,l.useThree)(e=>e.size),x=n.useMemo(()=>i?new I:new k,[i]),[j]=n.useState(()=>new w),v=(null==s||null==(m=s[0])?void 0:m.length)===4?4:3,y=n.useMemo(()=>{let r=i?new g:new T,a=e.map(e=>{let t=Array.isArray(e);return e instanceof u.Vector3||e instanceof u.Vector4?[e.x,e.y,e.z]:e instanceof u.Vector2?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(r.setPositions(a.flat()),s){t=0xffffff;let e=s.map(e=>e instanceof u.Color?e.toArray():e);r.setColors(e.flat(),v)}return r},[e,i,s,v]);return n.useLayoutEffect(()=>{x.computeLineDistances()},[e,x]),n.useLayoutEffect(()=>{o?j.defines.USE_DASH="":delete j.defines.USE_DASH,j.needsUpdate=!0},[o,j]),n.useEffect(()=>()=>{y.dispose(),j.dispose()},[y]),n.createElement("primitive",(0,h.default)({object:x,ref:d},c),n.createElement("primitive",{object:y,attach:"geometry"}),n.createElement("primitive",(0,h.default)({object:j,attach:"material",color:t,vertexColors:!!s,resolution:[p.width,p.height],linewidth:null!=(f=null!=r?r:a)?f:1,dashed:o,transparent:4===v},c)))});var F=e.i(42467),O=e.i(73445);let $=e=>{let t=(0,O.createStore)(e),s=e=>(function(e,t=e=>e){let s=n.default.useSyncExternalStore(e.subscribe,n.default.useCallback(()=>t(e.getState()),[e,t]),n.default.useCallback(()=>t(e.getInitialState()),[e,t]));return n.default.useDebugValue(s),s})(t,e);return Object.assign(s,t),s},V=0,H=(r=e=>(u.DefaultLoadingManager.onStart=(t,s,r)=>{e({active:!0,item:t,loaded:s,total:r,progress:(s-V)/(r-V)*100})},u.DefaultLoadingManager.onLoad=()=>{e({active:!1})},u.DefaultLoadingManager.onError=t=>e(e=>({errors:[...e.errors,t]})),u.DefaultLoadingManager.onProgress=(t,s,r)=>{s===r&&(V=r),e({active:!0,item:t,loaded:s,total:r,progress:(s-V)/(r-V)*100||100})},{errors:[],active:!1,progress:0,item:"",loaded:0,total:0}))?$(r):$;var W=e.i(50265),X=e.i(12754),Y=e.i(16582),q=e.i(82135);let Z=(0,Y.shaderMaterial)({time:0,pixelRatio:1},` uniform float pixelRatio;
    uniform float time;
    attribute float size;  
    attribute float speed;  
    attribute float opacity;
    attribute vec3 noise;
    attribute vec3 color;
    varying vec3 vColor;
    varying float vOpacity;
    void main() {
      vec4 modelPosition = modelMatrix * vec4(position, 1.0);
      modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
      modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
      modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
      vec4 viewPosition = viewMatrix * modelPosition;
      vec4 projectionPostion = projectionMatrix * viewPosition;
      gl_Position = projectionPostion;
      gl_PointSize = size * 25. * pixelRatio;
      gl_PointSize *= (1.0 / - viewPosition.z);
      vColor = color;
      vOpacity = opacity;
    }`,` varying vec3 vColor;
    varying float vOpacity;
    void main() {
      float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
      float strength = 0.05 / distanceToCenter - 0.1;
      gl_FragColor = vec4(vColor, strength * vOpacity);
      #include <tonemapping_fragment>
      #include <${q.version>=154?"colorspace_fragment":"encodings_fragment"}>
    }`),J=e=>e&&e.constructor===Float32Array,K=e=>e instanceof u.Vector2||e instanceof u.Vector3||e instanceof u.Vector4,Q=e=>Array.isArray(e)?e:K(e)?e.toArray():[e,e,e];function ee(e,t,s){return n.useMemo(()=>{if(void 0!==t)if(J(t))return t;else{if(t instanceof u.Color){let s=Array.from({length:3*e},()=>[t.r,t.g,t.b]).flat();return Float32Array.from(s)}if(K(t)||Array.isArray(t)){let s=Array.from({length:3*e},()=>Q(t)).flat();return Float32Array.from(s)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},s)},[t])}let et=n.forwardRef(({noise:e=1,count:t=100,speed:s=1,opacity:r=1,scale:a=1,size:i,color:c,children:d,...m},f)=>{n.useMemo(()=>(0,X.extend)({SparklesImplMaterial:Z}),[]);let p=n.useRef(null),x=(0,l.useThree)(e=>e.viewport.dpr),g=Q(a),j=n.useMemo(()=>Float32Array.from(Array.from({length:t},()=>g.map(u.MathUtils.randFloatSpread)).flat()),[t,...g]),v=ee(t,i,Math.random),y=ee(t,r),w=ee(t,s),b=ee(3*t,e),S=ee(void 0===c?3*t:t,J(c)?c:new u.Color(c),()=>1);return(0,o.useFrame)(e=>{p.current&&p.current.material&&(p.current.material.time=e.clock.elapsedTime)}),n.useImperativeHandle(f,()=>p.current,[]),n.createElement("points",(0,h.default)({key:`particle-${t}-${JSON.stringify(a)}`},m,{ref:p}),n.createElement("bufferGeometry",null,n.createElement("bufferAttribute",{attach:"attributes-position",args:[j,3]}),n.createElement("bufferAttribute",{attach:"attributes-size",args:[v,1]}),n.createElement("bufferAttribute",{attach:"attributes-opacity",args:[y,1]}),n.createElement("bufferAttribute",{attach:"attributes-speed",args:[w,1]}),n.createElement("bufferAttribute",{attach:"attributes-color",args:[S,3]}),n.createElement("bufferAttribute",{attach:"attributes-noise",args:[b,3]})),d||n.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:x,depthWrite:!1}))});var es=e.i(19455),er=e.i(15288),ea=e.i(96469),en=e.i(19493),ei=e.i(66310);let eo=(0,ei.default)("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),el=(0,ei.default)("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);var ec=e.i(98792);let ed=(0,ei.default)("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var eh=e.i(7363);let eu=(0,ei.default)("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]),em=(0,ei.default)("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);var ef=e.i(20332),ep=e.i(32761),ex=e.i(38485);function eg({name:e,position:t,children:s}){let[r,i]=(0,n.useState)(!1),[o,l]=(0,n.useState)(t||[0,0,0]),c=(0,n.useRef)(null),d=(0,n.useCallback)(e=>{if(e.stopPropagation(),i(!0),c.current){let e=new u.Vector3;c.current.getWorldPosition(e),l([e.x,e.y+1.5,e.z])}},[]),h=(0,n.useCallback)(()=>{i(!1)},[]);return(0,a.jsxs)("group",{children:[(0,a.jsx)("group",{ref:c,onPointerOver:d,onPointerOut:h,children:s}),r&&(0,a.jsx)(F.Html,{position:o,center:!0,distanceFactor:12,style:{pointerEvents:"none"},children:(0,a.jsx)("div",{className:"px-2.5 py-1 bg-amber-900/85 text-amber-50 text-xs font-bold rounded-lg shadow-lg backdrop-blur-sm border border-amber-500/40 whitespace-nowrap select-none",children:e})})]})}function ej(){let{progress:e}=H();return(0,a.jsxs)("div",{className:"flex flex-col items-center justify-center h-full bg-gradient-to-b from-muted/50 to-muted/30",children:[(0,a.jsxs)("div",{className:"relative",children:[(0,a.jsx)(ec.Loader2,{className:"h-16 w-16 animate-spin text-primary"}),(0,a.jsx)("div",{className:"absolute inset-0 flex items-center justify-center",children:(0,a.jsxs)("span",{className:"text-xs font-bold text-primary",children:[Math.round(e),"%"]})})]}),(0,a.jsx)("p",{className:"text-sm text-muted-foreground mt-4",children:"正在加载三维模型..."}),(0,a.jsx)("p",{className:"text-xs text-muted-foreground/60 mt-1",children:"首次加载可能需要几秒钟"})]})}function ev({animate:e}){let t=(0,n.useRef)(null),s=(0,n.useRef)(null);return(0,o.useFrame)(({clock:r})=>{if(e&&t.current&&s.current){let e=r.getElapsedTime();t.current.position.x=35*Math.sin(.15*e),t.current.position.z=35*Math.cos(.15*e),s.current.intensity=.5+.15*Math.sin(.25*e)}}),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("directionalLight",{ref:t,position:[35,55,35],intensity:1.8,castShadow:!0,"shadow-mapSize-width":2048,"shadow-mapSize-height":2048,"shadow-camera-far":200,"shadow-camera-left":-70,"shadow-camera-right":70,"shadow-camera-top":70,"shadow-camera-bottom":-70,"shadow-bias":-5e-5,"shadow-radius":2,color:"#fff8f0"}),(0,a.jsx)("ambientLight",{intensity:.5,color:"#e8f4fc"}),(0,a.jsx)("hemisphereLight",{color:"#b8d4e8",groundColor:"#9a8b7a",intensity:.6}),(0,a.jsx)("pointLight",{ref:s,position:[0,35,-25],intensity:.5,color:"#ffe4c4",distance:120,decay:2}),(0,a.jsx)("pointLight",{position:[-25,25,-25],intensity:.3,color:"#c8d8f0",distance:100,decay:2}),(0,a.jsx)("pointLight",{position:[0,-10,0],intensity:.15,color:"#f0e8e0",distance:80,decay:2})]})}let ey="#9a9488",ew="#7a756a",eb="#b8b4a8",eS="#8a857a",eM="#a8a092",eA="#787268",eC="#f0ece8",eE="#d0ccc8",eU="#fefcf9",ez="#a08060";function eL({position:e,size:t,color:s,weathering:r=.5,rotation:i=[0,0,0]}){let o=(0,n.useRef)(null),l=(0,ex.hashUnit)(e[0],e[1],e[2],t[0]),c=(0,n.useMemo)(()=>{let e=.94+.12*l,t=new u.Color(s).multiplyScalar(e);return new u.MeshStandardMaterial({color:t,roughness:Math.min(.92,.78+.12*r),metalness:.015,flatShading:!1})},[s,l,r]),d=(0,n.useMemo)(()=>{let e=new u.BoxGeometry(t[0],t[1],t[2],2,2,2),s=e.attributes.position;for(let e=0;e<s.count;e++){let a=s.getX(e),n=s.getY(e),i=s.getZ(e),o=Math.abs(a)/(t[0]/2)*r*.05;s.setX(e,a+((0,ex.hashUnit)(l,e,1)-.5)*o),s.setY(e,n+((0,ex.hashUnit)(l,e,2)-.5)*o*.5),s.setZ(e,i+((0,ex.hashUnit)(l,e,3)-.5)*o)}return e.computeVertexNormals(),e},[l,t,r]);return(0,a.jsx)("mesh",{ref:o,position:e,rotation:i,geometry:d,material:c,castShadow:!0,receiveShadow:!0})}function eP({center:e,radiusX:t,radiusY:s,thickness:r,width:i,startAngle:o,endAngle:l,stoneCount:c,color:d,weathering:h=.6}){let u=(0,n.useMemo)(()=>{let n=[],u=(l-o)/c;for(let l=0;l<c;l++){let c=o+u*(l+.5),m=e[0]+Math.cos(c)*t,f=e[1]+Math.sin(c)*s,p=u*t*.95,x=.9*r;n.push((0,a.jsx)(eL,{position:[m,f,e[2]],size:[p,x,i],color:d,weathering:h*(.8+.4*(0,ex.hashUnit)(e[0],e[1],e[2],l)),rotation:[0,0,c+Math.PI/2]},`arch-stone-${l}`))}return n},[e,t,s,r,i,o,l,c,d,h]);return(0,a.jsx)("group",{children:u})}function eD({center:e,radiusX:t,radiusY:s,width:r,layers:i=3,startAngle:o=Math.PI,endAngle:l=2*Math.PI,baseColor:c}){let d=(0,n.useMemo)(()=>{let n=[],d=r/i;for(let h=0;h<i;h++){let m=(h-(i-1)/2)*d,f=t+.05*h,p=s+.03*h,x=.05*h,g=new u.Color(c);g.offsetHSL(0,0,x-.025),n.push((0,a.jsx)(eP,{center:[e[0],e[1],e[2]+m],radiusX:f,radiusY:p,thickness:r/i*.85,width:.9*d,startAngle:o,endAngle:l,stoneCount:28,color:`#${g.getHexString()}`,weathering:.5+.1*h},`layer-${h}`))}return n},[e,t,s,r,i,o,l,c]);return(0,a.jsx)("group",{children:d})}function eG({position:e,size:t,hasDecoration:s=!0}){return(0,a.jsxs)("group",{position:e,children:[(0,a.jsxs)("mesh",{castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:t}),(0,a.jsx)("meshStandardMaterial",{color:eC,roughness:.6,metalness:.1})]}),s&&(0,a.jsxs)("mesh",{position:[0,t[1]/2+.02,0],children:[(0,a.jsx)("boxGeometry",{args:[.7*t[0],.04,.5*t[2]]}),(0,a.jsx)("meshStandardMaterial",{color:ew,roughness:.5,metalness:.2})]})]})}function e_({position:e,width:t,height:s,depth:r,hasCutwater:n=!0,cutwaterDirection:i=1}){return(0,a.jsxs)("group",{position:e,children:[(0,a.jsxs)("mesh",{position:[0,0,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[t,s,r]}),(0,a.jsx)("meshStandardMaterial",{color:eM,roughness:.9,metalness:.05})]}),(0,a.jsxs)("mesh",{position:[0,-s/2-.15,0],receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[1.2*t,.3,1.15*r]}),(0,a.jsx)("meshStandardMaterial",{color:eA,roughness:.95,metalness:0})]}),n&&(0,a.jsxs)("group",{position:[i*(t/2+.3*t),.1,0],rotation:[0,0,0],children:[(0,a.jsxs)("mesh",{position:[0,0,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("coneGeometry",{args:[.4*r,.6*t,4]}),(0,a.jsx)("meshStandardMaterial",{color:eA,roughness:.85,metalness:.05})]}),(0,a.jsxs)("mesh",{position:[0,-s/2-.1,0],receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.3*t,.2,.8*r]}),(0,a.jsx)("meshStandardMaterial",{color:eA,roughness:.9,metalness:0})]})]}),(0,a.jsxs)("mesh",{position:[0,-(.3*s),r/2+.01],children:[(0,a.jsx)("planeGeometry",{args:[.8*t,.3*s]}),(0,a.jsx)("meshStandardMaterial",{color:"#4a5a3a",roughness:1,metalness:0,transparent:!0,opacity:.3})]})]})}function eN({position:e,height:t,hasLion:s=!1}){return(0,a.jsxs)("group",{position:e,children:[(0,a.jsxs)("mesh",{position:[0,t/2,0],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.12,.15,t,8]}),(0,a.jsx)("meshStandardMaterial",{color:eC,roughness:.5,metalness:.15})]}),(0,a.jsxs)("mesh",{position:[0,t+.08,0],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.18,.14,.16,8]}),(0,a.jsx)("meshStandardMaterial",{color:eU,roughness:.4,metalness:.2})]}),s&&(0,a.jsxs)("group",{position:[0,t+.35,0],children:[(0,a.jsxs)("mesh",{castShadow:!0,children:[(0,a.jsx)("sphereGeometry",{args:[.18,12,12]}),(0,a.jsx)("meshStandardMaterial",{color:eC,roughness:.45,metalness:.2})]}),(0,a.jsxs)("mesh",{position:[0,.15,.08],castShadow:!0,children:[(0,a.jsx)("sphereGeometry",{args:[.12,12,12]}),(0,a.jsx)("meshStandardMaterial",{color:eC,roughness:.4,metalness:.2})]}),(0,a.jsxs)("mesh",{position:[0,-.22,0],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.2,.22,.1,8]}),(0,a.jsx)("meshStandardMaterial",{color:eE,roughness:.5,metalness:.15})]})]})]})}function eR({start:e,end:t,height:s}){let r=Math.sqrt(Math.pow(t[0]-e[0],2)+Math.pow(t[2]-e[2],2)),n=Math.atan2(t[0]-e[0],t[2]-e[2]),i=(e[0]+t[0])/2,o=(e[2]+t[2])/2;return(0,a.jsxs)("mesh",{position:[i,s,o],rotation:[0,n,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.1,.12,r]}),(0,a.jsx)("meshStandardMaterial",{color:eC,roughness:.5,metalness:.15})]})}function eI({position:e,length:t,width:s,stoneRows:r=8}){let i=(0,n.useMemo)(()=>{let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");t.fillStyle="#b8956a",t.fillRect(0,0,512,512);let s=512/r;t.strokeStyle="#8a7050",t.lineWidth=3;for(let e=0;e<=r;e++)t.beginPath(),t.moveTo(0,e*s),t.lineTo(512,e*s),t.stroke();for(let e=0;e<=6;e++)t.beginPath(),t.moveTo(85.33333333333333*e,0),t.lineTo(85.33333333333333*e,512),t.stroke();for(let e=0;e<r;e++)for(let r=0;r<6;r++){let a=.85+.3*(0,ex.hashUnit)(e,r,31),n=Math.floor(184*a),i=Math.floor(149*a),o=Math.floor(106*a);t.fillStyle=`rgba(${n}, ${i}, ${o}, 0.4)`,t.fillRect(85.33333333333333*r+2,e*s+2,85.33333333333333-4,s-4)}let a=new u.CanvasTexture(e);return a.wrapS=u.RepeatWrapping,a.wrapT=u.RepeatWrapping,a.repeat.set(3,3),a},[r]);return(0,a.jsx)("group",{position:e,children:(0,a.jsxs)("mesh",{receiveShadow:!0,castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.99*t,.15,.99*s]}),(0,a.jsx)("meshStandardMaterial",{map:i,roughness:.75,metalness:.05})]})})}function eT({bridge:e}){let t=(0,n.useRef)(null),s=(0,n.useRef)(null);return((0,o.useFrame)(({clock:e})=>{if(t.current){let s=e.getElapsedTime();t.current.position.y=-.8+.03*Math.sin(.4*s)}}),"arch"===e.structure.type)?(0,a.jsxs)("group",{children:[(0,a.jsxs)("mesh",{ref:t,rotation:[-Math.PI/2,0,0],position:[0,-.8,0],children:[(0,a.jsx)("planeGeometry",{args:[200,100,50,50]}),(0,a.jsx)("meshStandardMaterial",{ref:s,color:"#2d4a5e",roughness:.1,metalness:.4,transparent:!0,opacity:.75,side:u.DoubleSide})]}),(0,a.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],position:[0,-.85,0],children:[(0,a.jsx)("planeGeometry",{args:[60,30]}),(0,a.jsx)("meshStandardMaterial",{color:"#1a3040",roughness:.2,metalness:.3,transparent:!0,opacity:.5})]})]}):null}function ek(){return(0,a.jsxs)("group",{children:[(0,a.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],position:[0,-1.2,0],receiveShadow:!0,children:[(0,a.jsx)("planeGeometry",{args:[300,300]}),(0,a.jsx)("meshStandardMaterial",{color:"#c8c0b8",roughness:.88,metalness:.05,transparent:!0,opacity:.7})]}),(0,a.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],position:[0,-.9,55],receiveShadow:!0,children:[(0,a.jsx)("planeGeometry",{args:[200,20]}),(0,a.jsx)("meshStandardMaterial",{color:"#a8a090",roughness:.85,metalness:.05})]}),(0,a.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],position:[0,-1.1,-60],receiveShadow:!0,children:[(0,a.jsx)("planeGeometry",{args:[150,30]}),(0,a.jsx)("meshStandardMaterial",{color:"#b8b8a8",roughness:.9,metalness:.03})]}),(0,a.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],position:[0,-.9,-55],receiveShadow:!0,children:[(0,a.jsx)("planeGeometry",{args:[200,20]}),(0,a.jsx)("meshStandardMaterial",{color:"#a0a098",roughness:.87,metalness:.04})]})]})}function eB({scale:e=.45}){let t=(0,n.useRef)(null),s=37.02*e,r=7.23*e,i=9.6*e,l=.55*r,c=[0,.25*r,0],d=c[1]+l,h=d+.12*r,u=1.3*i,m=1.35*s;return(0,o.useFrame)(({clock:e})=>{if(t.current){let s=e.getElapsedTime();t.current.position.y=.015*Math.sin(.2*s)}}),(0,a.jsxs)("group",{ref:t,children:[(0,a.jsx)(eg,{name:"主拱圈",children:(0,a.jsx)(eD,{center:c,radiusX:.55*s,radiusY:l,width:i,layers:7,startAngle:.05*Math.PI,endAngle:.95*Math.PI,baseColor:ey})}),(0,a.jsx)(eg,{name:"拱顶石",children:(0,a.jsx)(eG,{position:[0,d,0],size:[.06*s,.1*r,.4*i],hasDecoration:!0})}),(0,a.jsx)(eg,{name:"敞肩拱",children:(0,a.jsxs)(a.Fragment,{children:[[{x:-(.3*s),z:0,rx:.18*r,ry:.22*r},{x:.3*s,z:0,rx:.18*r,ry:.22*r}].map((e,t)=>{let s=c[1]+.45*l;return(0,a.jsx)(eD,{center:[e.x,s,0],radiusX:e.rx,radiusY:e.ry,width:.85*i,layers:3,startAngle:.1*Math.PI,endAngle:.9*Math.PI,baseColor:eS},`small-arch-${t}`)}),[{x:-(.17*s),z:0,rx:.1*r,ry:.13*r},{x:.17*s,z:0,rx:.1*r,ry:.13*r}].map((e,t)=>{let s=c[1]+.65*l;return(0,a.jsx)(eD,{center:[e.x,s,0],radiusX:e.rx,radiusY:e.ry,width:.75*i,layers:2,startAngle:.1*Math.PI,endAngle:.9*Math.PI,baseColor:eb},`tiny-arch-${t}`)})]})}),(0,a.jsx)(eg,{name:"拱脚基础",children:(0,a.jsx)("group",{children:[-1,1].map(e=>(0,a.jsxs)("group",{children:[(0,a.jsxs)("mesh",{position:[e*s*.48,.12*r,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.14*s,.25*r,u]}),(0,a.jsx)("meshStandardMaterial",{color:eM,roughness:.9,metalness:.03})]}),(0,a.jsxs)("mesh",{position:[e*s*.48,-.05,0],receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.18*s,.15,u]}),(0,a.jsx)("meshStandardMaterial",{color:eA,roughness:.95,metalness:0})]})]},`foundation-${e}`))})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsxs)("group",{children:[(0,a.jsxs)("mesh",{position:[0,h,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[m,.08*r,u]}),(0,a.jsx)("meshStandardMaterial",{color:"#b8956a",roughness:.85,metalness:.02})]}),(0,a.jsx)(eF,{position:[0,h+.045*r,0],length:m,width:u})]})}),(0,a.jsx)(eg,{name:"栏杆",children:(0,a.jsxs)("group",{children:[Array.from({length:16}).map((e,t)=>{let s=.92*m*(t-8+.5)/16,i=.14*r,o=h+.08*r+i/2;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsxs)("mesh",{position:[s,o,-u/2+.25],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.08,i,.08]}),(0,a.jsx)("meshStandardMaterial",{color:"#8a7a6a",roughness:.8})]}),(0,a.jsxs)("mesh",{position:[s,o,u/2-.25],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.08,i,.08]}),(0,a.jsx)("meshStandardMaterial",{color:"#8a7a6a",roughness:.8})]})]},`railing-${t}`)}),(0,a.jsxs)("mesh",{position:[0,h+.16*r,-u/2+.25],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.92*m,.06,.06]}),(0,a.jsx)("meshStandardMaterial",{color:"#8a7a6a",roughness:.8})]}),(0,a.jsxs)("mesh",{position:[0,h+.16*r,u/2-.25],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.92*m,.06,.06]}),(0,a.jsx)("meshStandardMaterial",{color:"#8a7a6a",roughness:.8})]})]})})]})}function eF({position:e,length:t,width:s}){let r=(0,n.useMemo)(()=>{let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");t.fillStyle="#b8956a",t.fillRect(0,0,512,512);for(let e=0;e<12;e++)for(let s=0;s<12;s++){let r=42.666666666666664*s,a=42.666666666666664*e,n=.92+.16*(0,ex.hashUnit)(e,s,47),i=Math.round(184*n),o=Math.round(149*n),l=Math.round(106*n);t.fillStyle=`rgb(${i},${o},${l})`,t.fillRect(r+1.5,a+1.5,39.666666666666664,39.666666666666664)}let s=new u.CanvasTexture(e);return s.wrapS=s.wrapT=u.RepeatWrapping,s.repeat.set(4,4),s.anisotropy=4,s},[]);return(0,a.jsxs)("mesh",{position:e,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.98*t,.01,.98*s]}),(0,a.jsx)("meshStandardMaterial",{map:r,roughness:.9,metalness:0})]})}function eO({scale:e=.28}){let t=(0,n.useRef)(null),s=266.5*e,r=10*e,i=7.5*e,l=s/11;return(0,o.useFrame)(({clock:e})=>{if(t.current){let s=e.getElapsedTime();t.current.position.y=.01*Math.sin(.15*s)}}),(0,a.jsxs)("group",{ref:t,children:[(0,a.jsx)(eg,{name:"联拱",children:(0,a.jsx)("group",{children:Array.from({length:11}).map((e,t)=>(0,a.jsx)(n.default.Fragment,{children:(0,a.jsx)(eD,{center:[(t-5)*l,.35*r,0],radiusX:l/2,radiusY:.4*r,width:i,layers:5,startAngle:Math.PI,endAngle:2*Math.PI,baseColor:ey})},`arch-group-${t}`))})}),(0,a.jsx)(eg,{name:"拱顶石",children:(0,a.jsx)("group",{children:Array.from({length:11}).map((e,t)=>(0,a.jsx)(eG,{position:[(t-5)*l,.72*r,0],size:[.05*l,.06*r,1.01*i],hasDecoration:!1},`keystone-${t}`))})}),(0,a.jsx)(eg,{name:"桥墩",children:(0,a.jsx)("group",{children:Array.from({length:10}).map((e,t)=>(0,a.jsx)(e_,{position:[(t-5)*l+l/2,.2*r,0],width:.3*l,height:.4*r,depth:1.3*i,hasCutwater:!0,cutwaterDirection:-1},`pier-${t}`))})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsx)(eI,{position:[0,.78*r,0],length:1.02*s,width:.95*i,stoneRows:16})}),(0,a.jsx)(eg,{name:"望柱石狮",children:(0,a.jsxs)("group",{children:[Array.from({length:20}).map((e,t)=>{let o=.98*s*(t-10+.5)/20,l=(0,ex.hashUnit)(t,19,3)>.3;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsx)(eN,{position:[o,.85*r,-i/2-.15],height:.1*r,hasLion:l}),(0,a.jsx)(eN,{position:[o,.85*r,i/2+.15],height:.1*r,hasLion:l})]},`lugou-railing-${t}`)}),(0,a.jsx)(eR,{start:[-(.48*s),.92*r,-i/2-.15],end:[.48*s,.92*r,-i/2-.15],height:.92*r}),(0,a.jsx)(eR,{start:[-(.48*s),.92*r,i/2+.15],end:[.48*s,.92*r,i/2+.15],height:.92*r})]})})]})}function e$({scale:e=.25}){let t=(0,n.useRef)(null),s=731*e,r=7*e,i=5*e,l=s/44;return(0,o.useFrame)(({clock:e})=>{if(t.current){let s=e.getElapsedTime();t.current.position.y=.008*Math.sin(.18*s)}}),(0,a.jsxs)("group",{ref:t,children:[(0,a.jsx)(eg,{name:"筏型基础",children:(0,a.jsxs)("mesh",{position:[0,-(.15*r),0],receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[1.1*s,.2*r,3*i]}),(0,a.jsx)("meshStandardMaterial",{color:"#3a4a3a",roughness:.95,metalness:0,transparent:!0,opacity:.6})]})}),(0,a.jsx)(eg,{name:"牡蛎固基桥墩",children:(0,a.jsx)("group",{children:Array.from({length:43}).map((e,t)=>(0,a.jsx)(e_,{position:[(t-21)*l,.25*r,0],width:.25*l,height:.5*r,depth:1.8*i,hasCutwater:!1},`luoyang-pier-${t}`))})}),(0,a.jsx)(eg,{name:"石梁桥面",children:(0,a.jsx)(eI,{position:[0,.65*r,0],length:.98*s,width:i,stoneRows:20})}),(0,a.jsx)(eg,{name:"栏杆",children:(0,a.jsx)("group",{children:Array.from({length:16}).map((e,t)=>{let o=.95*s*(t-8+.5)/16;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsx)(eN,{position:[o,.72*r,-i/2-.1],height:.08*r,hasLion:!1}),(0,a.jsx)(eN,{position:[o,.72*r,i/2+.1],height:.08*r,hasLion:!1})]},`luoyang-rail-${t}`)})})})]})}function eV({scale:e=.2}){let t=(0,n.useRef)(null),s=2070*e,r=5.5*e,i=3.8*e,l=s/50;return(0,o.useFrame)(({clock:e})=>{if(t.current){let s=e.getElapsedTime();t.current.position.y=.008*Math.sin(.18*s)}}),(0,a.jsxs)("group",{ref:t,children:[(0,a.jsx)(eg,{name:"海水基础",children:(0,a.jsxs)("mesh",{position:[0,-(.2*r),0],receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[1.15*s,.35*r,3.5*i]}),(0,a.jsx)("meshStandardMaterial",{color:"#2a4a5e",roughness:.95,metalness:0,transparent:!0,opacity:.6})]})}),(0,a.jsx)(eg,{name:"桥墩",children:(0,a.jsx)("group",{children:Array.from({length:49}).map((e,t)=>(0,a.jsx)(e_,{position:[(t-24)*l+l/2,.25*r,0],width:.35*l,height:.5*r,depth:2*i,hasCutwater:!0,cutwaterDirection:-1},`anping-pier-${t}`))})}),(0,a.jsx)(eg,{name:"石梁",children:(0,a.jsx)("group",{children:Array.from({length:50}).map((e,t)=>(0,a.jsxs)("mesh",{position:[(t-25+.5)*l,.75*r,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.9*l,.08*r,i]}),(0,a.jsx)("meshStandardMaterial",{color:ez,roughness:.8,metalness:.05})]},`anping-beam-${t}`))})}),(0,a.jsx)(eg,{name:"憩亭",children:(0,a.jsx)("group",{children:[0,.25,.5,.75,1].map((e,t)=>(0,a.jsxs)("group",{position:[(e-.5)*s*.9,.82*r,0],children:[[[-1,1],[1,1],[-1,-1],[1,-1]].map(([e,t],s)=>(0,a.jsxs)("mesh",{position:[e*i*.7,.25*r,t*i*.7],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.12,.14,.5*r,8]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b4513",roughness:.7,metalness:.1})]},`pillar-${s}`)),(0,a.jsxs)("mesh",{position:[0,.52*r,0],castShadow:!0,children:[(0,a.jsx)("coneGeometry",{args:[1.3*i,.3*r,4]}),(0,a.jsx)("meshStandardMaterial",{color:"#2f4f2f",roughness:.6,metalness:.1})]})]},`pavilion-${t}`))})}),(0,a.jsx)(eg,{name:"栏杆",children:(0,a.jsx)("group",{children:Array.from({length:12}).map((e,t)=>{let o=.9*s*(t-6+.5)/12;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsxs)("mesh",{position:[o,.82*r,-i/2-.15],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.08,.1,.14*r,6]}),(0,a.jsx)("meshStandardMaterial",{color:eb,roughness:.6,metalness:.15})]}),(0,a.jsxs)("mesh",{position:[o,.82*r,i/2+.15],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.08,.1,.14*r,6]}),(0,a.jsx)("meshStandardMaterial",{color:eb,roughness:.6,metalness:.15})]})]},`rail-${t}`)})})})]})}function eH({scale:e=.18}){let t=(0,n.useRef)(null),s=518*e,r=12*e,i=11*e;return(0,o.useFrame)(({clock:e})=>{if(t.current){let s=e.getElapsedTime();t.current.position.y=.01*Math.sin(.2*s)}}),(0,a.jsxs)("group",{ref:t,children:[(0,a.jsx)(eg,{name:"东段拱桥",children:(0,a.jsxs)("group",{position:[-(.35*s),0,0],children:[(0,a.jsxs)("mesh",{position:[0,.25*r,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.4*s,.5*r,1.2*i]}),(0,a.jsx)("meshStandardMaterial",{color:eA,roughness:.9,metalness:.05})]}),(0,a.jsxs)("mesh",{position:[0,.6*r,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.38*s,.15*r,i]}),(0,a.jsx)("meshStandardMaterial",{color:ey,roughness:.7,metalness:.1})]})]})}),(0,a.jsx)(eg,{name:"西段梁桥",children:(0,a.jsxs)("group",{position:[.3*s,0,0],children:[(0,a.jsxs)("mesh",{position:[0,.15*r,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.3*s,.3*r,1.2*i]}),(0,a.jsx)("meshStandardMaterial",{color:eA,roughness:.9,metalness:.05})]}),(0,a.jsxs)("mesh",{position:[0,.35*r,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.28*s,.1*r,i]}),(0,a.jsx)("meshStandardMaterial",{color:ey,roughness:.7,metalness:.1})]})]})}),(0,a.jsx)(eg,{name:"浮桥",children:(0,a.jsxs)("group",{position:[0,0,0],children:[Array.from({length:6}).map((e,t)=>{let s=(t-2.5)*i*1.2;return(0,a.jsxs)("mesh",{position:[s,.15*r,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.8*i,.2*r,.9*i]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b4513",roughness:.7,metalness:.1})]},`boat-${t}`)}),(0,a.jsxs)("mesh",{position:[0,.27*r,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[7*i,.04*r,i]}),(0,a.jsx)("meshStandardMaterial",{color:"#a0522d",roughness:.8,metalness:.1})]})]})}),(0,a.jsx)(eg,{name:"亭台",children:(0,a.jsx)("group",{children:[{x:-(.45*s),z:.6*i},{x:.4*s,z:-(.6*i)}].map((e,t)=>(0,a.jsxs)("group",{position:[e.x,.7*r,e.z],children:[(0,a.jsxs)("mesh",{position:[0,.15*r,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.8*i,.3*r,.6*i]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b4513",roughness:.7,metalness:.1})]}),(0,a.jsxs)("mesh",{position:[0,.3*r,0],castShadow:!0,children:[(0,a.jsx)("coneGeometry",{args:[.5*i,.15*r,4]}),(0,a.jsx)("meshStandardMaterial",{color:"#2f4f2f",roughness:.6,metalness:.1})]})]},`pavilion-${t}`))})})]})}function eW({scale:e=.25}){let t=(0,n.useRef)(null),s=150*e,r=10*e,i=8*e;return(0,o.useFrame)(({clock:e})=>{if(t.current){let s=e.getElapsedTime();t.current.position.y=.006*Math.sin(.25*s)}}),(0,a.jsxs)("group",{ref:t,children:[(0,a.jsx)(eg,{name:"拱圈",children:(0,a.jsx)("group",{children:Array.from({length:9}).map((e,t)=>{let o=1-.15*Math.abs(t-Math.floor(4.5));return(0,a.jsx)(n.default.Fragment,{children:(0,a.jsx)(eD,{center:[s/9*(t-4),.4*r,0],radiusX:s/9/2*o,radiusY:.5*r*o,width:i,layers:4,startAngle:Math.PI,endAngle:2*Math.PI,baseColor:eC})},`arch-${t}`)})})}),(0,a.jsx)(eg,{name:"拱顶石",children:(0,a.jsx)("group",{children:Array.from({length:9}).map((e,t)=>{let n=Math.abs(t-Math.floor(4.5));return(0,a.jsx)(eG,{position:[s/9*(t-4),.9*r,0],size:[s/9/2*.08*(1-.15*n),.08*r,.3*i],hasDecoration:!1},`keystone-${t}`)})})}),(0,a.jsx)(eg,{name:"桥墩",children:(0,a.jsx)("group",{children:Array.from({length:8}).map((e,t)=>(0,a.jsx)(e_,{position:[s/9*(t-3.5)+s/9/2,.2*r,0],width:s/9*.3,height:.4*r,depth:1.3*i,hasCutwater:!1},`pier-${t}`))})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsx)(eI,{position:[0,.93*r,0],length:.95*s,width:.9*i,stoneRows:12})}),(0,a.jsx)(eg,{name:"石狮栏杆",children:(0,a.jsxs)("group",{children:[Array.from({length:16}).map((e,t)=>{let o=.9*s*(t-8+.5)/16,l=(0,ex.hashUnit)(t,23,7)>.4;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsx)(eN,{position:[o,+r,-i/2-.15],height:.12*r,hasLion:l}),(0,a.jsx)(eN,{position:[o,+r,i/2+.15],height:.12*r,hasLion:l})]},`rail-${t}`)}),(0,a.jsx)(eR,{start:[-(.43*s),1.06*r,-i/2-.15],end:[.43*s,1.06*r,-i/2-.15],height:1.06*r}),(0,a.jsx)(eR,{start:[-(.43*s),1.06*r,i/2+.15],end:[.43*s,1.06*r,i/2+.15],height:1.06*r})]})})]})}function eX({scale:e=.35,showMortiseTenon:t=!1}){let s=(0,n.useRef)(null),r=82*e,i=9*e,l=6*e;return(0,o.useFrame)(({clock:e})=>{if(s.current){let t=e.getElapsedTime();s.current.position.y=.008*Math.sin(.22*t)}}),(0,a.jsxs)("group",{ref:s,children:[(0,a.jsx)(eg,{name:"石桥台",children:(0,a.jsx)("group",{children:[-1,1].map(e=>(0,a.jsx)("group",{children:(0,a.jsxs)("mesh",{position:[e*(r/2+1),.15*i,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[3,.3*i,1.5*l]}),(0,a.jsx)("meshStandardMaterial",{color:eA,roughness:.9,metalness:.05})]})},`abutment-${e}`))})}),(0,a.jsx)(eg,{name:"编梁木拱",children:(0,a.jsxs)("group",{position:[0,.45*i,0],children:[[-1,0,1].map(e=>{let s=(Math.abs(e)+1)*l*.8;return(0,a.jsxs)("group",{position:[0,e*i*.15,0],children:[(0,a.jsxs)("mesh",{position:[0,0,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.85*r,.08*i,s]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b4513",roughness:.7,metalness:.1})]}),Array.from({length:8}).map((s,n)=>{let o=.85*r*(n-3.5)/8,c=e*l*.25;return(0,a.jsxs)("group",{children:[(0,a.jsxs)("mesh",{position:[o,.05*i,c],rotation:[0,0,.3],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.1*r,.08*i,.15]}),(0,a.jsx)("meshStandardMaterial",{color:"#a0522d",roughness:.7,metalness:.1})]}),t&&(0,a.jsxs)("group",{position:[o,0,0],children:[(0,a.jsxs)("mesh",{position:[0,0,-(.8*c)],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.15,.06*i,.2]}),(0,a.jsx)("meshStandardMaterial",{color:"#cd853f",roughness:.6,metalness:.15,emissive:"#cd853f",emissiveIntensity:.2})]}),(0,a.jsxs)("mesh",{position:[0,.08*i,-(.7*c)],children:[(0,a.jsx)("cylinderGeometry",{args:[.08,.08,.1,8]}),(0,a.jsx)("meshStandardMaterial",{color:"#5c3317",roughness:.8,metalness:.05})]})]})]},`brace-${n}`)})]},`layer-${e}`)}),t&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("mesh",{position:[0,0,.3*l],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.2,.1*i,.25]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b4513",roughness:.6,metalness:.15,emissive:"#ff6b4a",emissiveIntensity:.3})]}),(0,a.jsxs)("mesh",{position:[0,0,-(.3*l)],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.2,.1*i,.25]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b4513",roughness:.6,metalness:.15,emissive:"#ff6b4a",emissiveIntensity:.3})]})]})]})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsxs)("mesh",{position:[0,.7*i,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.88*r,.08*i,.9*l]}),(0,a.jsx)("meshStandardMaterial",{color:"#cd853f",roughness:.8,metalness:.05})]})}),(0,a.jsx)(eg,{name:"廊屋",children:(0,a.jsxs)("group",{position:[0,.8*i,0],children:[Array.from({length:12}).map((e,t)=>{let s=.8*r*(t-5.5)/12;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsxs)("mesh",{position:[s,.12*i,-l/2+.3],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.1,.12,.25*i,8]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b4513",roughness:.7,metalness:.1})]}),(0,a.jsxs)("mesh",{position:[s,.12*i,l/2-.3],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.1,.12,.25*i,8]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b4513",roughness:.7,metalness:.1})]})]},`corridor-pillar-${t}`)}),(0,a.jsxs)("mesh",{position:[0,.25*i,0],castShadow:!0,receiveShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.92*r,.05*i,1.1*l]}),(0,a.jsx)("meshStandardMaterial",{color:"#2f4f2f",roughness:.6,metalness:.1})]}),(0,a.jsxs)("mesh",{position:[0,.28*i,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[.9*r,.03*i,.15*l]}),(0,a.jsx)("meshStandardMaterial",{color:"#3a5a2a",roughness:.5,metalness:.15})]})]})})]})}function eY(){return(0,a.jsxs)("group",{position:[0,0,0],children:[(0,a.jsx)(eg,{name:"连拱",children:(0,a.jsx)("group",{children:Array.from({length:53}).map((e,t)=>{let s=Math.abs(t-Math.floor(26.5)),r=s<=1?1.15:1-.01*s;return(0,a.jsx)(n.default.Fragment,{children:(0,a.jsx)(eD,{center:[60/53*(t-26),3.5999999999999996,0],radiusX:60/53/2*r,radiusY:6*r,width:10,layers:3,startAngle:Math.PI,endAngle:2*Math.PI,baseColor:eM})},`arch-${t}`)})})}),(0,a.jsx)(eg,{name:"拱顶石",children:(0,a.jsx)("group",{children:Array.from({length:53}).map((e,t)=>{let s=Math.abs(t-Math.floor(26.5));return(0,a.jsx)(eG,{position:[60/53*(t-26),9.600000000000001,0],size:[60/53/2*.08*(s<=1?1.15:1-.01*s),.96,3],hasDecoration:!1},`keystone-${t}`)})})}),(0,a.jsx)(eg,{name:"桥墩",children:(0,a.jsx)("group",{children:Array.from({length:52}).map((e,t)=>(0,a.jsx)(e_,{position:[60/53*(t-25.5)+60/53/2,1.7999999999999998,0],width:60/53*.25,height:4.199999999999999,depth:13,hasCutwater:!0},`pier-${t}`))})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsx)(eI,{position:[0,9.959999999999999,0],length:57.599999999999994,width:8.8,stoneRows:10})}),(0,a.jsx)(eg,{name:"石栏杆",children:(0,a.jsxs)("group",{children:[Array.from({length:20}).map((e,t)=>{let s=54*(t-10+.5)/20;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsx)(eN,{position:[s,10.8,-5.1],height:1.2000000000000002,hasLion:!1}),(0,a.jsx)(eN,{position:[s,10.8,5.1],height:1.2000000000000002,hasLion:!1})]},`rail-${t}`)}),(0,a.jsx)(eR,{start:[-27,11.52,-5.1],end:[27,11.52,-5.1],height:11.52}),(0,a.jsx)(eR,{start:[-27,11.52,5.1],end:[27,11.52,5.1],height:11.52})]})})]})}function eq(){return(0,a.jsxs)("group",{position:[0,0,0],children:[(0,a.jsx)(eg,{name:"主拱圈",children:(0,a.jsx)(eD,{center:[0,3,0],radiusX:7.5,radiusY:5.5,width:12,layers:4,startAngle:Math.PI,endAngle:2*Math.PI,baseColor:eC})}),(0,a.jsx)(eg,{name:"拱顶石",children:(0,a.jsx)(eG,{position:[0,8.5,0],size:[2,1,3.5999999999999996],hasDecoration:!0})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsx)(eI,{position:[0,8.8,0],length:22.5,width:10.2,stoneRows:8})}),(0,a.jsx)(eg,{name:"石栏杆",children:(0,a.jsxs)("group",{children:[Array.from({length:12}).map((e,t)=>{let s=21.25*(t-6+.5)/12;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsx)(eN,{position:[s,9.5,-6.12],height:1.2,hasLion:!1}),(0,a.jsx)(eN,{position:[s,9.5,6.12],height:1.2,hasLion:!1})]},`rail-${t}`)}),(0,a.jsx)(eR,{start:[-10,10.2,-6.12],end:[10,10.2,-6.12],height:10.2}),(0,a.jsx)(eR,{start:[-10,10.2,6.12],end:[10,10.2,6.12],height:10.2})]})}),(0,a.jsx)(eg,{name:"桥头亭",children:(0,a.jsxs)("group",{position:[12,6,0],children:[(0,a.jsxs)("mesh",{position:[0,2.5,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[7.199999999999999,5,4.800000000000001]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b7355",roughness:.6,metalness:.1})]}),(0,a.jsxs)("mesh",{position:[0,5.5,0],castShadow:!0,children:[(0,a.jsx)("coneGeometry",{args:[8.399999999999999,2.5,4]}),(0,a.jsx)("meshStandardMaterial",{color:"#3a5a2a",roughness:.5,metalness:.15}),(0,a.jsx)("mesh",{rotation:[0,Math.PI/4,0]})]})]})})]})}function eZ(){return(0,a.jsxs)("group",{position:[0,0,0],children:[(0,a.jsx)(eg,{name:"并列拱",children:(0,a.jsx)("group",{children:Array.from({length:5}).map((e,t)=>{let s=1-.2*Math.abs(t-Math.floor(2.5));return(0,a.jsx)(n.default.Fragment,{children:(0,a.jsx)(eD,{center:[7*(t-2),3,0],radiusX:3.5*s,radiusY:5*s,width:30,layers:4,startAngle:Math.PI,endAngle:2*Math.PI,baseColor:eC})},`arch-${t}`)})})}),(0,a.jsx)(eg,{name:"拱顶石",children:(0,a.jsx)("group",{children:Array.from({length:5}).map((e,t)=>{let s=Math.floor(2.5),r=Math.abs(t-s);return(0,a.jsx)(eG,{position:[7*(t-2),8,0],size:[.35000000000000003*(1-.2*r),1,9],hasDecoration:t===s},`keystone-${t}`)})})}),(0,a.jsx)(eg,{name:"桥墩",children:(0,a.jsx)("group",{children:Array.from({length:4}).map((e,t)=>(0,a.jsx)(e_,{position:[7*(t-1.5)+3.5,1.5,0],width:2.1,height:3.5,depth:36,hasCutwater:!1},`pier-${t}`))})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsx)(eI,{position:[0,8.299999999999999,0],length:33.25,width:27.6,stoneRows:15})}),(0,a.jsx)(eg,{name:"龙纹栏杆",children:(0,a.jsxs)("group",{children:[Array.from({length:18}).map((e,t)=>{let s=31.5*(t-9+.5)/18;return(0,a.jsxs)(n.default.Fragment,{children:[(0,a.jsx)(eN,{position:[s,9,-15.12],height:1.2,hasLion:!1}),(0,a.jsx)(eN,{position:[s,9,15.12],height:1.2,hasLion:!1})]},`rail-${t}`)}),(0,a.jsx)(eR,{start:[-14.7,9.6,-15.12],end:[14.7,9.6,-15.12],height:9.6}),(0,a.jsx)(eR,{start:[-14.7,9.6,15.12],end:[14.7,9.6,15.12],height:9.6})]})})]})}function eJ(){return(0,a.jsxs)("group",{position:[0,0,0],children:[(0,a.jsx)(eg,{name:"木拱结构",children:(0,a.jsxs)("group",{position:[0,3,0],children:[Array.from({length:8}).map((e,t)=>{let s=t/7*Math.PI,r=40*Math.cos(s)*.3,n=10*Math.sin(s)*.25;return(0,a.jsx)("group",{rotation:[0,0,s],children:(0,a.jsxs)("mesh",{position:[r,n,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[28,.8,1.2]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b7355",roughness:.6,metalness:.1})]})},`beam-${t}`)}),Array.from({length:6}).map((e,t)=>{let s=t/5*Math.PI+Math.PI/6,r=40*Math.cos(s)*.25,n=10*Math.sin(s)*.2+.5;return(0,a.jsx)("group",{rotation:[0,0,s],children:(0,a.jsxs)("mesh",{position:[r,n,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[24,.6,.96]}),(0,a.jsx)("meshStandardMaterial",{color:"#a08868",roughness:.6,metalness:.1})]})},`beam2-${t}`)})]})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsx)(eI,{position:[0,4.5,0],length:36,width:6.4,stoneRows:12})}),(0,a.jsx)(eg,{name:"塔楼",children:(0,a.jsx)("group",{children:Array.from({length:5}).map((e,t)=>(0,a.jsxs)("group",{position:[32*(t-2)/4,6,0],children:[Array.from({length:4}).map((e,t)=>{let s=8*Math.floor(t/2)*.4-1.6;return(0,a.jsxs)("mesh",{position:[t%2*3.2-1.6,1.5,s],castShadow:!0,children:[(0,a.jsx)("cylinderGeometry",{args:[.3,.3,3,8]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b7355",roughness:.6,metalness:.1})]},`pillar-${t}`)}),(0,a.jsxs)("mesh",{position:[0,3.5,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[4,4,4]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b7355",roughness:.6,metalness:.1})]}),(0,a.jsxs)("mesh",{position:[0,6.5,0],castShadow:!0,children:[(0,a.jsx)("coneGeometry",{args:[5.6,3.5,4]}),(0,a.jsx)("meshStandardMaterial",{color:"#3a5a2a",roughness:.5,metalness:.15}),(0,a.jsx)("mesh",{rotation:[0,Math.PI/4,0]})]})]},`pavilion-${t}`))})}),(0,a.jsx)(eg,{name:"廊屋",children:(0,a.jsxs)("group",{children:[(0,a.jsxs)("mesh",{position:[0,7,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[35.2,3.5,5.6]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b7355",roughness:.6,metalness:.1,transparent:!0,opacity:.7})]}),(0,a.jsxs)("mesh",{position:[0,9,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[38,1,6.4]}),(0,a.jsx)("meshStandardMaterial",{color:"#3a5a2a",roughness:.5,metalness:.15})]})]})})]})}function eK(){return(0,a.jsxs)("group",{position:[0,0,0],children:[(0,a.jsx)(eg,{name:"编梁木拱",children:(0,a.jsxs)("group",{position:[0,2.6999999999999997,0],children:[Array.from({length:10}).map((e,t)=>{let s=t/9*Math.PI,r=35*Math.cos(s)*.28,n=9*Math.sin(s)*.23;return(0,a.jsx)("group",{rotation:[0,0,s],children:(0,a.jsxs)("mesh",{position:[r,n,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[22.75,.6300000000000001,.84]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b7355",roughness:.6,metalness:.1})]})},`beam1-${t}`)}),Array.from({length:8}).map((e,t)=>{let s=t/7*Math.PI+Math.PI/8,r=35*Math.cos(s)*.22,n=9*Math.sin(s)*.18+.36;return(0,a.jsx)("group",{rotation:[0,0,s],children:(0,a.jsxs)("mesh",{position:[r,n,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[19.25,.45,.7000000000000001]}),(0,a.jsx)("meshStandardMaterial",{color:"#a08868",roughness:.6,metalness:.1})]})},`beam2-${t}`)}),Array.from({length:6}).map((e,t)=>{let s=t/5*Math.PI+Math.PI/4,r=35*Math.cos(s)*.16,n=9*Math.sin(s)*.13+.72;return(0,a.jsx)("group",{rotation:[0,0,s],children:(0,a.jsxs)("mesh",{position:[r,n,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[15.75,.36,.56]}),(0,a.jsx)("meshStandardMaterial",{color:"#b89a78",roughness:.6,metalness:.1})]})},`beam3-${t}`)})]})}),(0,a.jsx)(eg,{name:"桥面",children:(0,a.jsx)(eI,{position:[0,3.78,0],length:30.8,width:5.46,stoneRows:10})}),(0,a.jsx)(eg,{name:"廊屋",children:(0,a.jsxs)("group",{children:[(0,a.jsxs)("mesh",{position:[0,5.8500000000000005,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[29.75,3.6,4.55]}),(0,a.jsx)("meshStandardMaterial",{color:"#8b7355",roughness:.6,metalness:.1,transparent:!0,opacity:.7})]}),(0,a.jsxs)("mesh",{position:[0,7.92,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[32.2,1.08,5.25]}),(0,a.jsx)("meshStandardMaterial",{color:"#3a5a2a",roughness:.5,metalness:.15})]}),(0,a.jsxs)("mesh",{position:[0,8.549999999999999,0],castShadow:!0,children:[(0,a.jsx)("boxGeometry",{args:[30.8,.27,.84]}),(0,a.jsx)("meshStandardMaterial",{color:"#3a5a2a",roughness:.5,metalness:.15})]})]})})]})}function eQ({bridge:e,config:t,interaction:s}){return(0,n.useMemo)(()=>{switch(e.id){case"zhaozhou":default:return(0,a.jsx)(eB,{});case"lugou":return(0,a.jsx)(eO,{});case"luoyang":return(0,a.jsx)(e$,{});case"anping":return(0,a.jsx)(eV,{});case"guangji":return(0,a.jsx)(eH,{});case"shiqikong":return(0,a.jsx)(eW,{});case"feihong":return(0,a.jsx)(eX,{});case"baodai":return(0,a.jsx)(eY,{});case"duanqiao":return(0,a.jsx)(eq,{});case"jinshui":return(0,a.jsx)(eZ,{});case"chengyang":return(0,a.jsx)(eJ,{});case"zhenguosi":return(0,a.jsx)(eK,{})}},[e.id])}function e0({bridge:e,config:t,interaction:s}){let r=(0,n.useRef)(null);(0,o.useFrame)(({clock:e})=>{if(r.current){let t=e.getElapsedTime();r.current.children.forEach((e,s)=>{e instanceof u.Line&&(e.material.opacity=.5+.2*Math.sin(2*t+s))})}});let i=(0,n.useMemo)(()=>e.mechanics.loadBearing.forceFlow.map(e=>{let s=e.magnitude*t.forceScale,r=new u.Vector3(.5*e.position.x,.5*e.position.y,.5*e.position.z),a=new u.Vector3(r.x+e.direction.x*s,r.y+e.direction.y*s,r.z+e.direction.z*s);return{start:r,end:a,color:"compression"===e.type?"#c94a3a":"#3a7ac9",magnitude:e.magnitude}}),[e,t.forceScale,.5]);return(0,a.jsx)("group",{ref:r,children:i.map((e,t)=>(0,a.jsxs)("group",{children:[(0,a.jsx)(B,{points:[e.start,e.end],color:e.color,lineWidth:3,transparent:!0,opacity:.7}),(0,a.jsxs)("mesh",{position:e.end.toArray(),children:[(0,a.jsx)("coneGeometry",{args:[.25,.5,8]}),(0,a.jsx)("meshStandardMaterial",{color:e.color,emissive:e.color,emissiveIntensity:.4})]}),s.showLabels&&(0,a.jsx)(F.Html,{position:e.start.toArray(),center:!0,style:{pointerEvents:"none",userSelect:"none"},children:(0,a.jsx)("div",{className:"bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs border border-border/50 whitespace-nowrap shadow-md",children:(0,a.jsxs)("div",{className:"font-medium text-primary",children:[e.magnitude," kN"]})})})]},`force-${t}`))})}function e1({bridge:e,config:t,interaction:s}){let r=(0,n.useRef)(null);(0,o.useFrame)(({clock:e})=>{if(r.current){let t=e.getElapsedTime();r.current.children.forEach((e,s)=>{if(e instanceof u.Mesh&&e.geometry instanceof u.SphereGeometry){let r=1+.08*Math.sin(2.5*t+.5*s);e.scale.setScalar(r)}})}});let i=(0,n.useMemo)(()=>e.mechanics.stress.stressFlow.map(e=>{let t=e.points.map(e=>new u.Vector3(.5*e.x,.5*e.y,.5*e.z)),s=e.intensity;return{points:t,color:s>.7?"#c94a3a":s>.4?"#c99a3a":"#3a8a4a",intensity:s}}),[e,.5]),l=(0,n.useMemo)(()=>e.mechanics.stress.criticalPoints.map(t=>{let s=new u.Vector3(.5*t.position.x,.5*t.position.y,.5*t.position.z),r=t.stressValue/e.mechanics.stress.maxStress;return{position:s,color:r>.8?"#c94a3a":r>.5?"#c99a3a":"#3a8a4a",name:t.name,stressValue:t.stressValue}}),[e,.5]);return(0,a.jsxs)("group",{ref:r,children:[i.map((e,t)=>(0,a.jsx)(B,{points:e.points,color:e.color,lineWidth:2,transparent:!0,opacity:.6},`stress-flow-${t}`)),l.map((e,t)=>(0,a.jsxs)("group",{children:[(0,a.jsxs)("mesh",{position:e.position.toArray(),children:[(0,a.jsx)("sphereGeometry",{args:[.35,16,16]}),(0,a.jsx)("meshStandardMaterial",{color:e.color,transparent:!0,opacity:.7,emissive:e.color,emissiveIntensity:.3})]}),s.showLabels&&(0,a.jsx)(F.Html,{position:e.position.toArray(),center:!0,style:{pointerEvents:"none",userSelect:"none",transform:"translateY(-20px)"},children:(0,a.jsxs)("div",{className:"bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs border border-border/50 whitespace-nowrap shadow-md",children:[(0,a.jsx)("div",{className:"font-medium",children:e.name}),(0,a.jsxs)("div",{className:"text-muted-foreground",children:[e.stressValue," MPa"]})]})})]},`critical-point-${t}`))]})}function e2({bridgeRef:e,controlsRef:t,fitNonce:s,onFitDone:r}){let{camera:a,scene:i,invalidate:o}=(0,l.useThree)(),c=(0,n.useRef)(!1);return(0,n.useEffect)(()=>{let s=0,n=()=>{if((()=>{let s=e.current;if(!s)return!1;let r=new u.Box3().setFromObject(s);if(r.isEmpty())return!1;let n=r.getSize(new u.Vector3),o=r.getCenter(new u.Vector3),l=(a.fov??45)*Math.PI/180,c=Math.max(n.x,n.z,n.y),d=1.35*Math.max(n.y/2/Math.tan(l/2),c/2/Math.tan(l/2));d=u.MathUtils.clamp(d,18,220);let h=new u.Vector3(1,.62,1).normalize(),m=new u.Vector3(o.x,o.y+.05*n.y,o.z);return a.position.copy(m.clone().add(h.multiplyScalar(d))),a.near=Math.max(.1,d/100),a.far=8*d,a.updateProjectionMatrix(),i.fog instanceof u.Fog&&(i.fog.near=1.4*d,i.fog.far=4*d),t.current&&(t.current.target.copy(m),t.current.minDistance=.35*d,t.current.maxDistance=3.2*d,t.current.update(),t.current.saveState?.()),!0})()){c.current=!0,o(),r?.();return}s<6&&(s+=1,setTimeout(n,60))};n()},[s]),null}function e5({bridge:e,config:t,interaction:s,animateLights:r,showParticles:i,fitNonce:o,onFitDone:l}){let h=(0,n.useRef)(null),u=(0,n.useRef)(null);return(0,n.useEffect)(()=>{"overview"===s.viewMode&&h.current&&h.current.reset()},[s.viewMode]),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(e2,{bridgeRef:u,controlsRef:h,fitNonce:o,onFitDone:l}),(0,a.jsx)(c.OrbitControls,{ref:h,enablePan:!0,enableZoom:!0,enableRotate:!0,autoRotate:s.autoRotate,autoRotateSpeed:.4,minDistance:20,maxDistance:220,maxPolarAngle:Math.PI/2.05,dampingFactor:.05,enableDamping:!0}),(0,a.jsx)(ev,{animate:r}),(0,a.jsx)(ek,{}),(0,a.jsx)(eT,{bridge:e}),s.showGrid&&(0,a.jsx)(d.Grid,{args:[300,300],cellSize:5,cellThickness:.25,cellColor:"#5a6a5a",sectionSize:25,sectionThickness:.5,sectionColor:"#3a4a3a",fadeDistance:180,fadeStrength:1,followCamera:!1,position:[0,-.9,0]}),(0,a.jsx)(W.ContactShadows,{position:[0,-.9,0],opacity:.35,scale:150,blur:2.5,far:60}),i&&(0,a.jsx)(et,{count:80,scale:100,size:2,speed:.2,color:"#ffd4a3",opacity:.6}),(0,a.jsx)("group",{ref:u,children:(0,a.jsx)(eQ,{bridge:e,config:t,interaction:s})}),t.showForces&&(0,a.jsx)(e0,{bridge:e,config:t,interaction:s}),t.showStress&&(0,a.jsx)(e1,{bridge:e,config:t,interaction:s})]})}function e3({bridge:e}){let[t,s]=(0,n.useState)(null),[r,o]=(0,n.useState)({showForces:!1,showStress:!1,showDeformation:!1,showComponents:!0,forceScale:.005,stressScale:1,deformationScale:10,animationSpeed:1}),[l,c]=(0,n.useState)({selectedComponent:null,highlightedForce:null,viewMode:"overview",showLabels:!0,showGrid:!1,autoRotate:!1}),[d,h]=(0,n.useState)(!1),[m,f]=(0,n.useState)(!1),[p,x]=(0,n.useState)(0);(0,n.useEffect)(()=>{let e=window.setTimeout(()=>s(function(){try{let e=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(e.getContext("webgl")||e.getContext("experimental-webgl")))}catch(e){return!1}}()),0);return()=>window.clearTimeout(e)},[]);let g=(0,n.useCallback)(()=>{c(e=>({...e,showLabels:!e.showLabels}))},[]),j=(0,n.useCallback)(()=>{c(e=>({...e,showGrid:!e.showGrid}))},[]),v=(0,n.useCallback)(()=>{c(e=>({...e,autoRotate:!e.autoRotate}))},[]),y=(0,n.useCallback)(()=>{h(e=>!e)},[]),w=(0,n.useCallback)(()=>{f(e=>!e)},[]),b=(0,n.useCallback)(()=>{c(e=>({...e,viewMode:"overview",autoRotate:!1})),x(e=>e+1)},[]);return!1===t?(0,a.jsx)("div",{className:"flex items-center justify-center h-[600px] bg-muted/30",children:(0,a.jsx)(er.Card,{className:"max-w-md",children:(0,a.jsx)(er.CardContent,{className:"pt-6",children:(0,a.jsxs)("div",{className:"flex flex-col items-center text-center space-y-4",children:[(0,a.jsx)(el,{className:"h-12 w-12 text-muted-foreground"}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h3",{className:"text-lg font-semibold mb-2",children:"3D 渲染不可用"}),(0,a.jsx)("p",{className:"text-sm text-muted-foreground",children:"您的浏览器不支持 WebGL，请使用现代浏览器（如 Chrome、Firefox、Safari）访问"})]})]})})})}):(0,a.jsxs)("div",{className:"relative w-full",style:{height:"650px"},children:[(0,a.jsxs)("div",{className:"absolute top-4 left-4 z-10 space-y-2",children:[(0,a.jsx)(er.Card,{className:"bg-card/95 backdrop-blur-md border-border/50 shadow-lg",children:(0,a.jsxs)(er.CardContent,{className:"p-3 space-y-2",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2 mb-3",children:[(0,a.jsx)(en.Layers,{className:"h-4 w-4 text-primary"}),(0,a.jsx)("span",{className:"text-sm font-medium",children:"显示控制"})]}),(0,a.jsxs)(es.Button,{variant:l.showLabels?"default":"outline",size:"sm",onClick:g,className:"w-full justify-start gap-2",children:[l.showLabels?(0,a.jsx)(eo,{className:"h-4 w-4"}):(0,a.jsx)(el,{className:"h-4 w-4"}),"标注文字"]})]})}),(0,a.jsx)(er.Card,{className:"bg-card/95 backdrop-blur-md border-border/50 shadow-lg",children:(0,a.jsxs)(er.CardContent,{className:"p-3 space-y-2",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2 mb-3",children:[(0,a.jsx)(ed,{className:"h-4 w-4 text-primary"}),(0,a.jsx)("span",{className:"text-sm font-medium",children:"视觉效果"})]}),(0,a.jsxs)(es.Button,{variant:d?"default":"outline",size:"sm",onClick:y,className:"w-full justify-start gap-2",children:[d?(0,a.jsx)(eu,{className:"h-4 w-4"}):(0,a.jsx)(em,{className:"h-4 w-4"}),"光影动画"]}),(0,a.jsxs)(es.Button,{variant:m?"default":"outline",size:"sm",onClick:w,className:"w-full justify-start gap-2",children:[(0,a.jsx)(eh.Sparkles,{className:"h-4 w-4"}),"粒子效果"]}),(0,a.jsxs)(es.Button,{variant:l.showGrid?"default":"outline",size:"sm",onClick:j,className:"w-full justify-start gap-2",children:[(0,a.jsx)(en.Layers,{className:"h-4 w-4"}),"显示网格"]})]})}),(0,a.jsx)(er.Card,{className:"bg-card/95 backdrop-blur-md border-border/50 shadow-lg",children:(0,a.jsxs)(er.CardContent,{className:"p-3 space-y-2",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2 mb-3",children:[(0,a.jsx)(ea.RotateCcw,{className:"h-4 w-4 text-primary"}),(0,a.jsx)("span",{className:"text-sm font-medium",children:"视角控制"})]}),(0,a.jsxs)(es.Button,{variant:l.autoRotate?"default":"outline",size:"sm",onClick:v,className:"w-full justify-start gap-2",children:[(0,a.jsx)(ea.RotateCcw,{className:"h-4 w-4"}),"自动旋转"]}),(0,a.jsxs)(es.Button,{variant:"outline",size:"sm",onClick:b,className:"w-full justify-start gap-2",children:[(0,a.jsx)(ea.RotateCcw,{className:"h-4 w-4"}),"重置视角"]})]})})]}),(0,a.jsx)("div",{className:"absolute bottom-4 right-4 z-10",children:(0,a.jsx)(er.Card,{className:"bg-card/95 backdrop-blur-md border-border/50 shadow-lg",children:(0,a.jsx)(er.CardContent,{className:"p-3",children:(0,a.jsxs)("div",{className:"space-y-2 text-xs",children:[(0,a.jsx)("div",{className:"font-medium mb-2 text-muted-foreground",children:"图例说明"}),(0,a.jsxs)("div",{className:"flex max-w-44 items-center gap-2",children:[(0,a.jsx)("div",{className:"h-2 w-2 rounded-full bg-primary"}),(0,a.jsx)("span",{children:"仅作结构外观示意；量化结果见“力学模型”页"})]})]})})})}),(0,a.jsx)("div",{className:"absolute top-4 right-4 z-10",children:(0,a.jsx)(er.Card,{className:"bg-card/95 backdrop-blur-md border-border/50 shadow-lg",children:(0,a.jsxs)(er.CardContent,{className:"p-3",children:[(0,a.jsx)("div",{className:"text-lg font-bold text-primary",children:e.name}),(0,a.jsxs)("div",{className:"text-xs text-muted-foreground",children:[e.dynasty," · ",e.location]})]})})}),(0,a.jsx)("div",{className:"absolute bottom-4 left-4 z-10",children:(0,a.jsx)(er.Card,{className:"bg-card/80 backdrop-blur-sm border-border/30 shadow",children:(0,a.jsx)(er.CardContent,{className:"p-2",children:(0,a.jsxs)("div",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[(0,a.jsx)(ef.Info,{className:"h-3 w-3"}),(0,a.jsx)("span",{children:"拖动旋转 · 滚轮缩放 · 右键平移"})]})})})}),(0,a.jsx)(ep.SceneErrorBoundary,{children:(0,a.jsx)(n.Suspense,{fallback:(0,a.jsx)(ej,{}),children:(0,a.jsxs)(i.Canvas,{shadows:!0,camera:{position:[28,18,28],fov:42},dpr:[1,1.5],frameloop:"demand",gl:{antialias:!0,alpha:!0,powerPreference:"high-performance",toneMapping:u.ACESFilmicToneMapping,toneMappingExposure:1.1},onCreated:({gl:e})=>{e.setClearColor(0,0)},children:[(0,a.jsx)("color",{attach:"background",args:["#f8f6f2"]}),(0,a.jsx)("fog",{attach:"fog",args:["#1a1a28",100,250]}),(0,a.jsx)(e5,{bridge:e,config:r,interaction:l,animateLights:d,showParticles:m,fitNonce:p})]})})})]})}e.s(["ZhaozhouBridge",()=>eB,"default",()=>e3],79318)}]);