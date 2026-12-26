-- Dados fictícios para o teste: nomes de exemplo e consultas de hoje na clínica da recepção.
UPDATE users SET name = 'Marina Exemplo' WHERE email = 'patient@example.com';
UPDATE users SET name = 'Paula Exemplo' WHERE email = 'professional@example.com';
UPDATE users SET name = 'Recepção Exemplo' WHERE email = 'receptionist@example.com';

CREATE TEMP TABLE clinica AS
SELECT r.clinic_id AS id FROM clinic_receptionists r JOIN users u ON u.id = r.user_id
WHERE u.email = 'receptionist@example.com';
UPDATE clinics SET name = 'Clínica Exemplo' WHERE id IN (SELECT id FROM clinica);

UPDATE appointments SET scheduled_at = scheduled_at - interval '2 days'
WHERE scheduled_at::date = current_date;

CREATE TEMP TABLE escolhidas AS
SELECT id, patient_id, row_number() OVER (ORDER BY (email <> 'patient@example.com'), patient_id) AS n
FROM (
  SELECT DISTINCT ON (a.patient_id) a.id, a.patient_id, u.email
  FROM appointments a
  JOIN patient_profiles p ON p.id = a.patient_id
  JOIN users u ON u.id = p.user_id
  JOIN clinic_members m ON m.professional_profile_id = a.professional_id
  WHERE m.clinic_id IN (SELECT id FROM clinica)
  ORDER BY a.patient_id, a.id
) x;

UPDATE users SET name = (ARRAY['Marina Exemplo','Carlos Modelo','Beatriz Amostra','João Teste'])[e.n]
FROM escolhidas e JOIN patient_profiles p ON p.id = e.patient_id
WHERE users.id = p.user_id AND e.n <= 4;

UPDATE appointments a SET status = 'CONFIRMED', checked_in_at = NULL, called_at = NULL,
  scheduled_at = current_date + time '09:00' + (e.n - 1) * interval '30 minutes'
FROM escolhidas e WHERE a.id = e.id AND e.n <= 4;

SELECT u.name, a.scheduled_at, a.status, e.n FROM appointments a
JOIN escolhidas e ON e.id = a.id JOIN patient_profiles p ON p.id = a.patient_id
JOIN users u ON u.id = p.user_id WHERE e.n <= 4 ORDER BY e.n;
SELECT id AS clinic_id FROM clinica \g (format=unaligned tuples_only=on) out/clinic-id.txt

-- Nenhum nome gerado pelo seed aparece nos prints.
UPDATE users SET name = 'Rafael Exemplo'
WHERE id IN (SELECT p.user_id FROM professional_profiles p
             JOIN clinic_members m ON m.professional_profile_id = p.id
             WHERE m.clinic_id IN (SELECT id FROM clinica))
  AND email <> 'professional@example.com';
