import {
  SMMLV_2027_ANNOUNCED_AT,
  SMMLV_2027_DECREE,
  UVT_2027_PROYECTADA,
  UVT_2027_RESOLUTION,
  formatPesos,
  isSmmlv2027Vigente,
  isUvt2027Vigente,
} from '@/lib/laborIndicators';

type Variant = 'smmlv2027' | 'uvt2027';

/**
 * Banner público de estado normativo (copy para lectores).
 * El flip interno vive en `lib/laborIndicators.ts` + `doc/ops/pendiente-decreto-uvt-smmlv-2027.md`.
 * No mencionar nombres de constantes ni archivos en la UI.
 */
export default function NormativeStatusBanner({
  variant = 'smmlv2027',
  className = '',
}: {
  variant?: Variant;
  className?: string;
}) {
  if (variant === 'uvt2027') {
    const vigente = isUvt2027Vigente();
    return (
      <section
        className={`rounded-2xl border p-5 text-sm sm:p-6 ${
          vigente
            ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
            : 'border-amber-200 bg-amber-50/90 text-amber-950'
        } ${className}`}
        role="note"
      >
        <p className="font-semibold">
          {vigente ? 'UVT 2027 vigente' : 'Estado normativo'}
        </p>
        <p className="mt-2 leading-relaxed">
          {vigente ? (
            <>
              La UVT 2027 es {formatPesos(UVT_2027_PROYECTADA)}
              {UVT_2027_RESOLUTION ? (
                <>
                  {' '}
                  ({UVT_2027_RESOLUTION})
                </>
              ) : null}
              . Los topes de renta del año gravable 2026 siguen con la UVT 2026.
            </>
          ) : (
            <>
              El valor {formatPesos(UVT_2027_PROYECTADA)} corresponde a un{' '}
              <strong>proyecto</strong> de la DIAN. Hasta la resolución en Diario
              Oficial, no lo uses en declaraciones ni liquidaciones.
            </>
          )}
        </p>
      </section>
    );
  }

  const vigente = isSmmlv2027Vigente();
  return (
    <section
      className={`rounded-2xl border p-5 text-sm sm:p-6 ${
        vigente
          ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
          : 'border-amber-200 bg-amber-50/90 text-amber-950'
      } ${className}`}
      role="note"
    >
      <p className="font-semibold">Estado normativo</p>
      <p className="mt-2 leading-relaxed">
        {vigente ? (
          <>
            SMMLV y auxilio de transporte 2027 ya están formalizados
            {SMMLV_2027_DECREE ? (
              <>
                {' '}
                (<strong>{SMMLV_2027_DECREE}</strong>)
              </>
            ) : null}
            .
          </>
        ) : (
          <>
            Cifras del <strong>anuncio de concertación</strong> del{' '}
            {SMMLV_2027_ANNOUNCED_AT}. El Gobierno debe formalizarlas con decreto.
            Hasta que salgan en el Diario Oficial, no las uses como norma publicada
            para liquidaciones.
          </>
        )}
      </p>
    </section>
  );
}
