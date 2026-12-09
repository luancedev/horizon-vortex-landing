export const Logo = ({ width, height }: { height: string; width: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      aria-label="Horizon Vertex"
      role="img"
      viewBox="600 420 402 400"
    >
      <path
        fill="#3b54a0"
        d="M612 490q0-57 56-57h60l2 62c1 25 12 45 35 56 20 9 40 11 60 11 25 3 41 23 41 58v75l-56 2c-35 0-58-22-62-52-4-35-28-57-63-58h-73Z"
      />
      <path
        fill="#3b54a0"
        d="M612 607h63c30 1 50 21 55 61v140h-62q-56 0-56-58Z"
      />
      <path
        fill="#ffcc85"
        d="M875 433h65q52 0 52 52v97h-62q-55 0-55-52Zm117 242v75q0 58-57 58h-60v-78q0-55 55-55Z"
      />
    </svg>
  );
};
