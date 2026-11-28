import { useEffect, useRef } from 'react'
import { gridFragmentShader, gridVertexShader } from '@/components/effects/shaders/gridShader'

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl')
    if (!gl) return

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, gridVertexShader)
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, gridFragmentShader)
    const program = gl.createProgram()
    if (!vertexShader || !fragmentShader || !program) return

    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragmentShader)
    gl.linkProgram(program)
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'u_time')
    const uResolution = gl.getUniformLocation(program, 'u_resolution')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0

    const draw = (time: number) => {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform1f(uTime, time * 0.001)
      gl.uniform2f(uResolution, canvas.width, canvas.height)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const loop = (time: number) => {
      draw(time)
      frameId = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(frameId)
      if (document.hidden) return
      if (reducedMotion.matches) {
        draw(0)
      } else {
        frameId = requestAnimationFrame(loop)
      }
    }

    // Keep the drawing buffer in sync with the CSS layout size.
    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = Math.round((canvas.clientWidth || 1280) * dpr)
      const height = Math.round((canvas.clientHeight || 720) * dpr)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        if (reducedMotion.matches) draw(0)
      }
    }

    const resizeObserver = new ResizeObserver(syncSize)
    resizeObserver.observe(canvas)
    syncSize()
    start()
    reducedMotion.addEventListener('change', start)
    document.addEventListener('visibilitychange', start)

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      reducedMotion.removeEventListener('change', start)
      document.removeEventListener('visibilitychange', start)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-40 mix-blend-screen" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
