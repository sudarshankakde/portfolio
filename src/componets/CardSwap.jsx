import React, { Children, cloneElement, forwardRef, isValidElement, useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import './CardSwap.css';

export const Card = forwardRef(({ customClass, ...rest }, ref) => (
  <div ref={ref} {...rest} className={`card ${customClass ?? ''} ${rest.className ?? ''}`.trim()} />
));
Card.displayName = 'Card';

const makeSlot = (i, distX, distY, total) => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i
});

const placeNow = (el, slot, skew) => {
  if (!el) return;
  gsap.set(el, {
    x: slot.x,
    y: slot.y,
    z: slot.z,
    xPercent: -50,
    yPercent: -50,
    skewY: skew,
    transformOrigin: 'center center',
    zIndex: slot.zIndex,
    force3D: true
  });
};

const buildOrderFrom = (currentOrder, targetIdx) => {
  const pos = currentOrder.indexOf(targetIdx);
  if (pos <= 0) return currentOrder;
  return [...currentOrder.slice(pos), ...currentOrder.slice(0, pos)];
};

const CardSwap = ({
  width = 500,
  height = 400,
  cardDistance = 40,
  verticalDistance = 50,
  delay = 4000,
  pauseOnHover = true,
  activeIndex = null,
  onActiveChange,
  onCardClick,
  skewAmount = 4,
  easing = 'elastic',
  children
}) => {
  const config =
    easing === 'elastic'
      ? {
          ease: 'elastic.out(0.6,0.9)',
          durDrop: 1.6,
          durMove: 1.6,
          durReturn: 1.6,
          promoteOverlap: 0.8,
          returnDelay: 0.05
        }
      : {
          ease: 'power1.inOut',
          durDrop: 0.8,
          durMove: 0.8,
          durReturn: 0.8,
          promoteOverlap: 0.45,
          returnDelay: 0.2
        };

  const childArr = useMemo(() => Children.toArray(children), [children]);
  const refs = useMemo(
    () => childArr.map(() => React.createRef()),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [childArr.length]
  );

  const order = useRef(Array.from({ length: childArr.length }, (_, i) => i));

  const tlRef = useRef(null);
  const intervalRef = useRef();
  const container = useRef(null);
  const animateToOrderRef = useRef(null);
  const isHoveredDeckRef = useRef(false);
  const activeIndexRef = useRef(activeIndex);
  const onActiveChangeRef = useRef(onActiveChange);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    onActiveChangeRef.current = onActiveChange;
  }, [onActiveChange]);

  useEffect(() => {
    const total = refs.length;
    refs.forEach((r, i) => {
      if (r.current) {
        placeNow(r.current, makeSlot(i, cardDistance, verticalDistance, total), skewAmount);
      }
    });
    onActiveChangeRef.current?.(order.current[0] ?? 0);

    const animateToOrder = (targetIdx) => {
      if (order.current.length < 2) return;
      const currentOrder = order.current;
      const pos =
        typeof targetIdx === 'number' && targetIdx >= 0 && targetIdx < currentOrder.length
          ? currentOrder.indexOf(targetIdx)
          : 1;

      if (pos <= 0) return;

      const exiting = currentOrder.slice(0, pos);
      const nextOrder = buildOrderFrom(currentOrder, currentOrder[pos]);
      const promoting = nextOrder.slice(0, nextOrder.length - exiting.length);

      tlRef.current?.kill();
      order.current = nextOrder;
      onActiveChangeRef.current?.(nextOrder[0]);

      const tl = gsap.timeline();
      tlRef.current = tl;

      exiting.forEach((idx, i) => {
        const el = refs[idx]?.current;
        if (!el) return;
        tl.to(
          el,
          {
            y: 450,
            duration: config.durDrop,
            ease: config.ease
          },
          i * 0.06
        );
      });

      tl.addLabel('promote', `-=${config.durDrop * config.promoteOverlap}`);
      promoting.forEach((idx, i) => {
        const el = refs[idx]?.current;
        if (!el) return;
        const slot = makeSlot(i, cardDistance, verticalDistance, refs.length);
        tl.set(el, { zIndex: slot.zIndex }, 'promote');
        tl.to(
          el,
          {
            x: slot.x,
            y: slot.y,
            z: slot.z,
            duration: config.durMove,
            ease: config.ease
          },
          `promote+=${i * 0.15}`
        );
      });

      tl.addLabel('return', `promote+=${config.durMove * config.returnDelay}`);
      exiting.forEach((idx) => {
        const el = refs[idx]?.current;
        if (!el) return;
        const backSlot = makeSlot(nextOrder.indexOf(idx), cardDistance, verticalDistance, refs.length);
        tl.call(
          () => {
            gsap.set(el, { zIndex: backSlot.zIndex });
          },
          undefined,
          'return'
        );
        tl.to(
          el,
          {
            x: backSlot.x,
            y: backSlot.y,
            z: backSlot.z,
            duration: config.durReturn,
            ease: config.ease
          },
          'return'
        );
      });
    };

    animateToOrderRef.current = animateToOrder;

    const startAuto = () => {
      clearInterval(intervalRef.current);
      intervalRef.current = window.setInterval(() => {
        if (activeIndexRef.current !== null || isHoveredDeckRef.current) return;
        animateToOrder();
      }, delay);
    };

    startAuto();

    if (pauseOnHover) {
      const node = container.current;
      if (!node) return () => clearInterval(intervalRef.current);
      const pause = () => {
        isHoveredDeckRef.current = true;
        tlRef.current?.pause();
        clearInterval(intervalRef.current);
      };
      const resume = () => {
        isHoveredDeckRef.current = false;
        tlRef.current?.play();
        startAuto();
      };
      node.addEventListener('mouseenter', pause);
      node.addEventListener('mouseleave', resume);
      return () => {
        node.removeEventListener('mouseenter', pause);
        node.removeEventListener('mouseleave', resume);
        clearInterval(intervalRef.current);
        tlRef.current?.kill();
      };
    }
    return () => {
      clearInterval(intervalRef.current);
      tlRef.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardDistance, verticalDistance, delay, pauseOnHover, skewAmount, easing]);

  useEffect(() => {
    if (typeof activeIndex === 'number') {
      animateToOrderRef.current?.(activeIndex);
    }
  }, [activeIndex]);

  const rendered = childArr.map((child, i) =>
    isValidElement(child)
      ? cloneElement(child, {
          key: i,
          ref: refs[i],
          style: { width, height, ...(child.props.style ?? {}) },
          onClick: e => {
            child.props.onClick?.(e);
            onCardClick?.(i);
          }
        })
      : child
  );

  return (
    <div ref={container} className="card-swap-container" style={{ width, height }}>
      {rendered}
    </div>
  );
};

export default CardSwap;
