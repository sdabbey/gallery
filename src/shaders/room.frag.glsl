// varying vec3 vNormal;
// void main(){
//     gl_FragColor = vec4(normalize(vNormal) * 0.5 + 0.5, 1.0);
// }


varying vec3 vNormal;
varying vec3 vWorldPos;
uniform vec3 uLightPos;
uniform vec3 uBaseColor;
uniform float uAmbient;

uniform float uAttenuation;
uniform float uLightIntensity;

uniform float uShininess;
uniform float uSpecStrength;




void main(){
    vec3 N = normalize(vNormal);

    // Direction toward the light
    vec3 lightVector = uLightPos - vWorldPos;
    vec3 L = normalize(lightVector);

    // Lambertian diffuse
    float diffuse = max(dot(N, L), 0.0);


    // Distance attenuation
    float distanceSquared = dot(lightVector, lightVector);
    float attenuation = 1.0 / (1.0 + uAttenuation * distanceSquared);

    // Specular highlights
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 H = normalize(L + V);
    float spec = diffuse > 0.0 ? pow(max(dot(N, H), 0.0), uShininess) : 0.0;


    // Combine ambient and attenuated diffuse
    //vec3 color = uBaseColor * (uAmbient + diffuse * attenuation * uLightIntensity);

    // Combine ambient, attenuated diffuse, and specular highlights
    vec3 color = uBaseColor * (uAmbient + diffuse * attenuation * uLightIntensity) + vec3(uSpecStrength * spec * attenuation * uLightIntensity);
    // vec3 color = uBaseColor * (uAmbient + diffuse * attenuation);
gl_FragColor = vec4(color, 1.0);
    //gl_FragColor = vec4(vec3(diffuse), 1.0);
    //gl_FragColor = vec4(vec3(attenuation), 1.0);

    // float directLight = diffuse * attenuation;

    // gl_FragColor = vec4(vec3(directLight), 1.0);
    #include <colorspace_fragment>


    
}