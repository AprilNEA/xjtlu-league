'use client';
/**
 * Props:
 *   - name: 用户名
 *   - id: 用户ID
 *   - className: 风格类名
 *              - keystone: 合并卡
 *              - retro: 科协
 *              - tech: SIA
 *              - future: iOS Club
 *              - industrial: IEEE
 * 
 * 主要依赖 CSS 动画和 useEffect 钩子实现动态效果。
 */

import { useEffect, useRef } from 'react';
import './styles/keystone.css';
import './styles/retro.css';
import './styles/tech.css';
import './styles/future.css';
import './styles/industrial.css';

interface CardProps {
  name?: string;
  id?: string;
  className?: string;
}

const Card = ({ 
  name = "", 
  id = "",
  className = "" 
}: CardProps) => {
  const starsContainerRef = useRef<HTMLDivElement>(null);
  const particleFieldRef = useRef<HTMLDivElement>(null);
  const arcContainerRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // 动态生成数据星尘（仅科幻风格需要）
    if (starsContainerRef.current && className.includes('keystone')) {
      const starsContainer = starsContainerRef.current;
      const starCount = 100;

      for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star', 'keystone');
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        const delay = Math.random() * 5;
        const duration = Math.random() * 3 + 4;
        star.style.animationDelay = `${delay}s`;
        star.style.animationDuration = `${duration}s`;
        starsContainer.appendChild(star);
      }
    }

    // 动态生成粒子效果（仅工业风格需要）
    if (particleFieldRef.current && className.includes('industrial')) {
      const particleField = particleFieldRef.current;
      const particleCount = 50;
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 3 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particleField.appendChild(particle);
      }
    }

    // 能量电弧效果（仅工业风格需要）
    if (arcContainerRef.current && className.includes('industrial')) {
      const svg = arcContainerRef.current;
      const ringRadius = 125;
      const center = { x: 125, y: 125 };

      const createArc = () => {
        const angle = Math.random() * 2 * Math.PI;
        const endX = center.x + ringRadius * Math.cos(angle);
        const endY = center.y + ringRadius * Math.sin(angle);

        const midX1 = center.x + (endX - center.x) * 0.3 + (Math.random() - 0.5) * 40;
        const midY1 = center.y + (endY - center.y) * 0.3 + (Math.random() - 0.5) * 40;
        
        const midX2 = center.x + (endX - center.x) * 0.7 + (Math.random() - 0.5) * 40;
        const midY2 = center.y + (endY - center.y) * 0.7 + (Math.random() - 0.5) * 40;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${center.x},${center.y} Q ${midX1},${midY1} ${midX2},${midY2} T ${endX},${endY}`);
        svg.appendChild(path);

        setTimeout(() => {
          path.remove();
        }, 500);
      };

      const arcInterval = setInterval(createArc, 200);
      
      return () => clearInterval(arcInterval);
    }
  }, [className]);

  // 根据className确定风格
  const getStyle = () => {
    if (className.includes('retro')) return 'retro';
    if (className.includes('tech')) return 'tech';
    if (className.includes('future')) return 'future';
    if (className.includes('keystone')) return 'keystone';
    if (className.includes('industrial')) return 'industrial';
    return 'keystone'; // 默认科幻风格
  };

  const style = getStyle();

  // 渲染未来工业风风格
  if (style === 'industrial') {
    return (
      <div className={`card-container ${style} ${className}`}>
        <div className="card">
          {/* 粒子星尘背景 */}
          <div className="particle-field" ref={particleFieldRef}></div>
          
          {/* 卡片内容层 */}
          <div className="card-content">
            {/* 顶部 Logo 区域 */}
            <div className="header">
              <div className="ieee-logo">IEEE</div>
              <div className="card-type">Energy Core Member</div>
            </div>

            {/* 核心视觉区域 */}
            <div className="core-visual">
              <div className="containment-ring"></div>
              <div className="energy-core"></div>
              <svg className="arc-container" viewBox="0 0 250 250" ref={arcContainerRef}></svg>
            </div>

            {/* 底部信息区域 */}
            <div className="footer-info">
              <div className="status-indicator">
                <div className="status-bar"></div>
                <div className="status-bar"></div>
                <div className="status-bar"></div>
                <div className="status-bar"></div>
                <div className="status-bar"></div>
              </div>
              <div className="user-info">
                <div className="name">{name}</div>
                <div className="id">MEMBER ID: {id}</div>
              </div>
              <div className="slogan">Advancing Technology for Humanity</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 渲染未来科技感风格
  if (style === 'future') {
    return (
      <div className={`card-container ${style} ${className}`}>
        <div className="card">
          {/* 动态渐变背景 */}
          <div className="dynamic-gradient-bg"></div>
          
          {/* 液态玻璃主体 */}
          <div className="absolute inset-0">
            <div className="liquid-glass shape1">
              <div className="light-particle particle1"></div>
              <div className="light-particle particle4"></div>
            </div>
            <div className="liquid-glass shape2">
              <div className="light-particle particle2"></div>
            </div>
            <div className="liquid-glass shape3">
              <div className="light-particle particle3"></div>
              <div className="light-particle particle5"></div>
            </div>
          </div>

          {/* 卡片内容层 */}
          <div className="card-content">
            {/* 左上角图标 */}
            <div className="icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M6 3H8V21H6C4.34315 21 3 19.6569 3 18V6C3 4.34315 4.34315 3 6 3ZM19 3H10V5H19C19.5523 5 20 5.44772 20 6V9H22V6C22 4.34315 20.6569 3 19 3ZM10 19H19C20.6569 19 22 17.6569 22 16V13H20V16C20 16.5523 19.5523 17 19 17H10V19ZM14.0002 11H17.0002C17.5525 11 18.0002 11.4477 18.0002 12V14C18.0002 14.5523 17.5525 15 17.0002 15H16.0002L14.0002 17V15H12.0002C11.4479 15 11.0002 14.5523 11.0002 14V12C11.0002 11.4477 11.4479 11 12.0002 11H14.0002Z"></path>
              </svg>
            </div>

            {/* 信息区域 */}
            <div className="info-section">
              <div className="info-panel">
                <h3 className="club-name">iOS Club</h3>
                <h2 className="member-name">{name}</h2>
                <p className="member-id-label">MEMBER ID: {id}</p>
              </div>
            </div>

            {/* 底部 Slogan */}
            <div className="slogan">
              <p>Stay Hungry, Stay Foolish</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 渲染科技感风格
  if (style === 'tech') {
    return (
      <div className={`card-container ${style} ${className}`}>
        <div className="card">
          {/* 核心视觉元素 */}
          <div className="geometric-array">
            <div className="geo-shape"></div>
            <div className="geo-shape pixelated"></div>
            <div className="geo-shape"></div>
            <div className="geo-shape"></div>
            <div className="geo-shape pixelated"></div>
            <div className="geo-shape"></div>
            <div className="geo-shape"></div>
            <div className="geo-shape pixelated"></div>
            <div className="geo-shape"></div>
            <div className="geo-shape"></div>
          </div>

          {/* 卡片内容 */}
          <div className="card-content">
            <div className="top-section">
              <div className="logo">
                <span className="logo-text">SIA</span>
              </div>
              <div className="member-info">
                <p className="member-name">{name}</p>
                <p className="member-title">SENIOR INNOVATION FELLOW</p>
                <p className="member-id">{id}</p>
              </div>
            </div>
            
            <div className="footer">
              <p className="slogan">Innovation in Motion</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 渲染复古极客风格
  if (style === 'retro') {
    return (
      <div className={`card-container ${style} ${className}`}>
        <div className="card">
          {/* 噪点和扫描线覆盖层 */}
          <div className="pixel-art retro"></div>

          {/* 顶部区域 (Logo & 个人信息) */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-start text-white">
            {/* Logo (左侧) */}
            <div className="text-3xl font-bold">
              <div className="logo retro">
                CA
              </div>
            </div>
            {/* 个人信息 (右侧) */}
            <div className="info-panel retro">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="label">// NAME:</p>
                  <p className="value">[{name}]</p>
                </div>
                <div>
                  <p className="label">// MEMBER_ID:</p>
                  <p className="value">[{id}]</p>
                </div>
              </div>
            </div>
          </div>

          {/* Slogan (右下角) */}
          <div className="absolute bottom-6 right-6 slogan retro">
            <p>Science</p>
            <p>Drives</p>
            <p>Progress_</p>
          </div>
          
          {/* 核心视觉区 (中下部) - 使用SVG绘制像素图形 */}
          <div className="absolute bottom-0 left-0 w-full h-2/3 flex items-center justify-center">
            <svg viewBox="0 0 150 150" className="w-full h-full">
              <g fill="none" stroke="white" strokeWidth="3" strokeLinecap="square">
                {/* UI窗口 2 (底层) */}
                <path className="window-2 retro" d="M 40 70 h 70 v 50 h -70 z M 40 78 h 70" />

                {/* UI窗口 1 (顶层) */}
                <path className="window-1 retro" d="M 30 50 h 70 v 50 h -70 z M 30 58 h 70" />
                
                {/* CPU芯片 */}
                <g className="cpu retro" transform="translate(85, 95)">
                  <path d="M 0 0 h 25 v 25 h -25 z" />
                  <path d="M 5 5 h 15 v 15 h -15 z" strokeWidth="2"/>
                  <path d="M -3 3 h 3 M -3 8 h 3 M -3 13 h 3 M -3 18 h 3" strokeWidth="1.5" />
                  <path d="M 25 3 h 3 M 25 8 h 3 M 25 13 h 3 M 25 18 h 3" strokeWidth="1.5" />
                  <path d="M 3 -3 v 3 M 8 -3 v 3 M 13 -3 v 3 M 18 -3 v 3" strokeWidth="1.5" />
                  <path d="M 3 25 v 3 M 8 25 v 3 M 13 25 v 3 M 18 25 v 3" strokeWidth="1.5" />
                </g>

                {/* 鼠标指针 */}
                <path className="cursor retro" fill="white" d="M 55 45 l 0 20 l -8 -5 l 8 -5 l -5 -8 z" transform="rotate(20 55 45)"/>
              </g>
            </svg>
          </div>
        </div>
      </div>
    );
  }

  // 渲染科幻风格（默认）
  return (
    <div className={`card-container ${style} ${className}`}>
      <div className={`grid-background ${style}`}></div>
      
      {/* 科幻风格特有的星星背景 */}
      <div className={`stars-background ${style}`} ref={starsContainerRef}></div>
      
      <div className={`power-core-container ${style}`}>
        <div id="supernova-core" className={style}></div>
        
        {/* 科幻风格特有的PCB轨迹 */}
        <div className={`pcb-traces ${style}`}>
          <svg viewBox="0 0 350 565" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', top: 0, left: 0 }}>
            <defs>
              <linearGradient id="plasma-gradient" x1="0%" y1="100%" x2="80%" y2="20%">
                <stop offset="0%" style={{ stopColor: '#1E3A8A' }} />
                <stop offset="100%" style={{ stopColor: '#FF4500' }} />
              </linearGradient>
            </defs>
            <path d="M -5 565 L -5 450 L 80 450 L 80 320 L 180 320 L 180 200 L 300 200 L 300 80 L 355 80" />
            <path d="M -5 480 L 120 480 L 120 380 L 250 380 L 250 250 L 355 250"/>
            <path d="M 50 565 L 50 280 L 150 280 L 150 100 L 220 100 L 220 -5" />
            <path d="M -5 350 L 80 350 L 80 250 L 140 250 L 140 150 L 280 150 L 280 50 L 355 50" />
            <path d="M 150 565 L 150 420 L 260 420 L 260 300 L 355 300" />
            <path d="M -5 280 L 50 280 L 50 180 L 120 180" />
          </svg>
        </div>
      </div>
      
      {/* 科幻风格特有的液态晶体 */}
      <div className={`liquid-crystal ${style}`}></div>
      
      <div className={`protocol-title ${style}`}>
        KEYSTONE PROTOCOL
      </div>

      <div className={`keystone-badge ${style}`}>
        <div className={`badge-quadrant-container ${style}`}>
          <div className={`badge-quadrant q1 ${style}`}>
            <svg width="18" height="18" viewBox="0 0 10 10">
              <rect width="4" height="4" fill="#A7C7E7"></rect>
              <rect x="5" y="5" width="4" height="4" fill="#A7C7E7"></rect>
            </svg>
          </div>
          <div className={`badge-quadrant q2 ${style}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC371" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12s4-8 8-8 8 8 8 8-4 8-8 8-8-8-8-8z"></path>
            </svg>
          </div>
          <div className={`badge-quadrant q3 ${style}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F1948A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polyline>
            </svg>
          </div>
          <div className={`badge-quadrant q4 ${style}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#82E0AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="2"></circle>
              <line x1="12" y1="2" x2="12" y2="6"></line>
              <line x1="12" y1="18" x2="12" y2="22"></line>
              <line x1="22" y1="12" x2="18" y2="12"></line>
              <line x1="6" y1="12" x2="2" y2="12"></line>
            </svg>
          </div>
        </div>
      </div>

      <div className={`name-panel ${style}`}>
        <div className={`panel-name ${style}`}>{name}</div>
        <div className={`panel-id ${style}`}>ID: {id}</div>
      </div>
    </div>
  );
};

export default Card;