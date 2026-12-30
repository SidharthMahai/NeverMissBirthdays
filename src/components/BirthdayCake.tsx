import { useRef } from 'react';

const colors = ['#ec466e', '#32bcb6', '#ffac2e', '#9672ef'];

export function BirthdayCake() {
  const scene = useRef<HTMLDivElement>(null);
  function tilt(horizontal: number, vertical: number) {
    scene.current?.style.setProperty('--yaw', horizontal * 18 + 'deg');
    scene.current?.style.setProperty('--pitch', vertical * -14 + 'deg');
  }

  return (
    <div className="cake-scene" ref={scene} aria-hidden="true"
      onPointerMove={event => {
        if (event.pointerType === 'touch') return;
        const rect = event.currentTarget.getBoundingClientRect();
        tilt((event.clientX - rect.left) / rect.width - .5, (event.clientY - rect.top) / rect.height - .5);
      }}
      onPointerLeave={() => tilt(0, 0)}>
      <div className="cake-model">
        <svg viewBox="0 0 600 580" fill="none">
          <defs>
            {[
              ['sponge', '#e75877', '#ff98ac', '#ffb6be', '#ff849e', '#ca355b'],
              ['cream', '#f5bda3', '#fff5dc', '#fffdf2', '#fff2dc', '#f2af94'],
              ['plate', '#177986', '#6bd7d7', '#bdf6ed', '#51bbb8', '#197283'],
              ['wax', '#b44076', '#ff95ac', '#ffd3d9', '#ff7899', '#c5356c'],
            ].map(([id, ...shades]) => (
              <linearGradient id={id} key={id}>
                {shades.map((color, index) => <stop key={color} offset={index / 4} stopColor={color} />)}
              </linearGradient>
            ))}
            <radialGradient id="berry" cx=".32" cy=".23" r=".8">
              <stop stopColor="#ffb7a8"/><stop offset=".32" stopColor="#ff4562"/>
              <stop offset=".78" stopColor="#dc123b"/><stop offset="1" stopColor="#930e36"/>
            </radialGradient>
            <radialGradient id="fire" cy=".75" r=".75">
              <stop stopColor="#fffde1"/><stop offset=".58" stopColor="#ffca42"/><stop offset="1" stopColor="#ff7829"/>
            </radialGradient>
            <radialGradient id="shadow">
              <stop stopColor="#842649" stopOpacity=".34"/><stop offset="1" stopColor="#842649" stopOpacity="0"/>
            </radialGradient>
            <g id="dollop">
              <ellipse rx="25" ry="9" fill="#ac2548" opacity=".18"/>
              <path fill="url(#cream)" d="M-21 0Q-29-17-8-24L3-36Q5-27 15-22Q30-10 20 1Q4 12-21 0"/>
              <path d="M-12 2Q-19-10 0-26Q-8-6-2 6" fill="#fffdf4"/>
            </g>
            <g id="cherry">
              <use href="#dollop"/>
              <circle cy="-26" r="17" fill="url(#berry)"/>
              <path d="M1-39q1-20 12-25" stroke="#875244" strokeWidth="3.5" strokeLinecap="round"/>
            </g>
          </defs>
          <ellipse cx="300" cy="512" rx="242" ry="45" fill="url(#shadow)"/>
          <g className="cake-float">
            <path fill="url(#plate)" d="M260 415Q280 471 212 485C175 516 425 516 388 485Q320 471 340 415"/>
            <path fill="url(#plate)" d="M86 380v16c0 86 428 86 428 0v-16"/>
            <ellipse cx="300" cy="380" rx="214" ry="65" fill="#9ce3da" stroke="#d7fff2" strokeWidth="4"/>
            <ellipse cx="300" cy="383" rx="191" ry="54" fill="#30757e" opacity=".36"/>
            <path fill="url(#sponge)" d="M126 237v135c0 76 348 76 348 0V237"/>
            {[303,348].map(height => <path key={height} transform={'translate(126 '+height+')'}
              fill="url(#cream)" d="M0 0c0 76 348 76 348 0v13C348 89 0 89 0 13Z"/>)}
            <path fill="url(#cream)" stroke="#f9cbb1" strokeWidth="2"
              d="M120 235v38q14 29 27 2t32 15v21c0 26 31 28 31 2v-8c0-22 28-17 30 0s31 23 34 2 36-20 36 4v16c0 26 32 24 32-4v-23c0-17 29-20 31-1s31 14 31-6 29-29 29-7v5c0 25 29 16 29-5v-15q18 4 18-19v-17Z"/>
            <ellipse cx="300" cy="235" rx="180" ry="59" fill="#fff7e7"/>
            {[170,212,254,296,338,380,422].map((left,index) => (
              <use key={left} href="#dollop" x={left} y={189 + Math.pow(index-3,2)*3}/>
            ))}
            {[239,300,361].map((left,index) => (
              <g key={left} transform={'translate('+left+' '+(index === 1 ? 67 : 106)+')'}>
                <ellipse cy="130" rx="16" ry="5" fill="#bb744c" opacity=".25"/>
                <rect y="30" x="-11" width="22" height="100" rx="5" fill={index === 1 ? 'url(#plate)' : 'url(#wax)'}/>
                {[50,72,94,116].map(top => <path key={top} transform={'translate(0 '+top+')'} d="M-11 0l22-12v8L-11 8Z" fill="white" opacity=".8"/>)}
                <path stroke="#6d3747" strokeWidth="3" d="M0 30V18"/>
                <path className="flame" d="M0-22C-5-6-28 16 0 23C28 16 6-10 0-22" fill="url(#fire)"/>
              </g>
            ))}
            {Array.from({ length: 9 }, (_,index) => (
              <use key={index} href={index % 2 ? '#dollop' : '#cherry'}
                x={300 + (index-4)*37} y={274 - Math.pow(index-4,2)*2.4}/>
            ))}
            {Array.from({length: 19}, (_,index) => (
              <rect key={index} width="6" height="13" rx="3" fill={colors[index%4]}
                transform={'translate('+(144+index*17)+' '+(391-Math.pow(index-9,2)*.38+index%2*13)+') rotate('+(index*73)+')'}/>
            ))}
          </g>
        </svg>
        <svg viewBox="0 0 600 580" className="cake-confetti">
          {Array.from({ length: 26 }, (_, index) => {
            const angle = index * Math.PI / 13;
            const radius = index % 2 ? 249 : 285;
            return <g key={index} transform={'translate('+(300+Math.cos(angle)*radius)+' '+(269+Math.sin(angle)*radius*.86)+') rotate('+index*67+')'}>
              <path fill={colors[index%4]} style={{ animationDelay: -index*.6+'s' }}
                d={index%3 ? 'M-4-10h8v20h-8z' : 'M0-16Q2-2 14 0Q2 2 0 16Q-2 2-14 0Q-2-2 0-16'}/>
            </g>;
          })}
        </svg>
      </div>
    </div>
  );
}
