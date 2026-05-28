$(document).ready(function () {

    $('#task-form').on('submit', function (e) {
        e.preventDefault();
        // קבלת שם המשימה מהשדה
        const taskTitle = $('#task-title').val();
        // יצירת משימה חדשה 
        $.ajax({
            url: '/tasks',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ title: taskTitle }),
            success: function (newTask) {
                $('#tasks-list').prepend(`
                    <li id="task-${newTask.id}" class="list-group-item d-flex justify-content-between align-items-center mb-2 shadow-sm rounded">
                        <div class="flex-grow-1 me-3 task-content-area">
                            <span class="task-text">${newTask.title}</span>
                            <input type="text" class="form-control task-input d-none" value="${newTask.title}" data-id="${newTask.id}">
                        </div>
                        <div>
                            <button class="btn btn-sm btn-success toggle-btn" data-id="${newTask.id}">בוצע</button>
                            <button class="btn btn-sm btn-info edit-btn" data-id="${newTask.id}">ערוך</button>
                            <button class="btn btn-sm btn-danger delete-btn" data-id="${newTask.id}">מחק</button>
                        </div>
                    </li>
                `);
                $('#task-title').val('');
            },
            error: function (err) {
                alert('שגיאה בהוספת המשימה');
            }
        });
    });

    // שינוי סטטוס המשימה (בוצע/החזר)
    $('#tasks-list').on('click', '.toggle-btn', function () {
        const button = $(this);
        const taskId = button.data('id');
        const taskSpan = button.closest('li').find('.task-text');

        $.ajax({
            url: `/tasks/${taskId}/toggle`,
            method: 'POST',
            success: function (updatedTask) {
                if (updatedTask.isCompleted) {
                    taskSpan.addClass('completed');
                    button.text('החזר').removeClass('btn-success').addClass('btn-secondary');
                } else {
                    taskSpan.removeClass('completed');
                    button.text('בוצע').removeClass('btn-secondary').addClass('btn-success');
                }
            },
            error: function () {
                alert('שגיאה בעדכון המשימה');
            }
        });
    });
    // מחיקת משימה
    $('#tasks-list').on('click', '.delete-btn', function () {
        const button = $(this);
        const taskId = button.data('id');
        const listItem = $(`#task-${taskId}`);
        if (confirm('האם אתה בטוח שברצונך למחוק משימה זו?')) {
            $.ajax({
                url: `/tasks/${taskId}`,
                method: 'DELETE',
                success: function (response) {
                    if (response.success) listItem.remove();

                },
                error: function () {
                    alert('שגיאה במחיקת המשימה');
                }
            });
        }
    });
    // עריכת שם המשימה
    $('#tasks-list').on('click', '.edit-btn', function () {
        const button = $(this);
        const taskId = button.data('id');
        const row = $(`#task-${taskId}`);
        const span = row.find('.task-text');
        const input = row.find('.task-input');

        if (button.text().trim() === 'ערוך') {
            span.addClass('d-none');
            input.removeClass('d-none').focus();

            button.text('שמור').removeClass('btn-info').addClass('btn-primary');
        }
        else {
            const newTitle = input.val();

            if (newTitle.trim() === "") {
                alert("שם המשימה לא יכול להיות ריק");
                return;
            }

            $.ajax({
                url: `/tasks/${taskId}`,
                method: 'PUT',
                contentType: 'application/json',
                data: JSON.stringify({ title: newTitle }),
                success: function (updatedTask) {
                    span.text(updatedTask.title);
                    input.addClass('d-none');
                    span.removeClass('d-none');
                    button.text('ערוך').removeClass('btn-primary').addClass('btn-info');
                },
                error: function () {
                    alert('שגיאה בעדכון המשימה');
                }
            });
        }
    });
});
