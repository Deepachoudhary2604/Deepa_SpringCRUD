const API_URL = '/students';
let isEditing = false;

document.addEventListener('DOMContentLoaded', () => {
    loadStudents();
});

async function loadStudents() {
    const loadingState = document.getElementById('loadingState');
    const emptyState = document.getElementById('emptyState');
    const tableWrapper = document.getElementById('tableWrapper');

    loadingState.style.display = 'block';
    emptyState.style.display = 'none';
    tableWrapper.style.display = 'none';

    try {
        const response = await fetch(API_URL);
        const students = await response.json();

        loadingState.style.display = 'none';

        if (students.length === 0) {
            emptyState.style.display = 'block';
        } else {
            tableWrapper.style.display = 'block';
            renderTable(students);
        }

        updateStats(students);
    } catch (error) {
        loadingState.style.display = 'none';
        emptyState.style.display = 'block';
        showToast('Failed to load students', 'error');
    }
}

function renderTable(students) {
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';

    students.forEach((student, index) => {
        const tr = document.createElement('tr');
        tr.className = 'row-enter';
        tr.style.animationDelay = `${index * 0.05}s`;
        tr.innerHTML = `
            <td><strong>#${student.id}</strong></td>
            <td><span class="student-name">${escapeHtml(student.name)}</span></td>
            <td><span class="student-email">${escapeHtml(student.email)}</span></td>
            <td><span class="course-badge">${escapeHtml(student.course)}</span></td>
            <td>
                <div class="actions-cell">
                    <button class="action-btn edit" title="Edit" onclick="editStudent(${student.id}, '${escapeAttr(student.name)}', '${escapeAttr(student.email)}', '${escapeAttr(student.course)}')">✎</button>
                    <button class="action-btn delete" title="Delete" onclick="deleteStudent(${student.id})">✕</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function updateStats(students) {
    document.getElementById('totalStudents').textContent = students.length;
    const uniqueCourses = new Set(students.map(s => s.course));
    document.getElementById('totalCourses').textContent = uniqueCourses.size;
}

async function handleSubmit(event) {
    event.preventDefault();

    const studentId = document.getElementById('studentId').value;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const course = document.getElementById('course').value.trim();

    if (!name || !email || !course) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    const student = { name, email, course };

    try {
        let response;
        if (isEditing && studentId) {
            response = await fetch(`${API_URL}/${studentId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
            showToast('Student updated successfully!', 'success');
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
            showToast('Student added successfully!', 'success');
        }

        resetForm();
        loadStudents();
    } catch (error) {
        showToast('Operation failed. Please try again.', 'error');
    }
}

function editStudent(id, name, email, course) {
    isEditing = true;
    document.getElementById('studentId').value = id;
    document.getElementById('name').value = name;
    document.getElementById('email').value = email;
    document.getElementById('course').value = course;
    document.getElementById('formTitle').innerHTML = '<span class="section-icon">✎</span> Edit Student';
    document.getElementById('submitBtn').innerHTML = '<span class="btn-icon">✓</span> Update Student';
    document.getElementById('cancelEditBtn').style.display = 'inline-flex';
    document.getElementById('formSection').scrollIntoView({ behavior: 'smooth' });
}

async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        showToast('Student deleted successfully!', 'success');
        loadStudents();
    } catch (error) {
        showToast('Failed to delete student', 'error');
    }
}

function cancelEdit() {
    resetForm();
}

function resetForm() {
    isEditing = false;
    document.getElementById('studentForm').reset();
    document.getElementById('studentId').value = '';
    document.getElementById('formTitle').innerHTML = '<span class="section-icon">✦</span> Add New Student';
    document.getElementById('submitBtn').innerHTML = '<span class="btn-icon">+</span> Add Student';
    document.getElementById('cancelEditBtn').style.display = 'none';
}

function showToast(message, type) {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toastIcon');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toastIcon.textContent = type === 'success' ? '✓' : '✕';
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
}

function escapeAttr(str) {
    return str.replace(/'/g, "\\'").replace(/"/g, '\\"');
}
