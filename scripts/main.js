
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
(function () {
	let currentButton;

	function run(event) {
		loadWorkspace(event.target);
		let code = javascript.javascriptGenerator.workspaceToCode(
			Blockly.getMainWorkspace(),
		);

		try {
			eval(code);
		} catch (error) {
			console.log(error);
		}
	}

	function loadWorkspace(button) {
		const workspace = Blockly.getMainWorkspace();
		if (button.blocklySave) {
			Blockly.serialization.workspaces.load(button.blocklySave, workspace);
		} else {
			workspace.clear();
		}
	}

	function save(button) {
		button.blocklySave = Blockly.serialization.workspaces.save(
			Blockly.getMainWorkspace(),
		);
	}

	function enableMakerMode() {
		document.body.setAttribute('mode', 'maker');
		document.querySelectorAll('.button').forEach((btn) => {
			btn.addEventListener('click', handlePlay);
			btn.removeEventListener('click', enableBlocklyMode);
		});
	}

	function enableBlocklyMode(e) {
		document.body.setAttribute('mode', 'blockly');
		currentButton = e.target;
		loadWorkspace(currentButton);
	}

	enableMakerMode();
	document.querySelector('#run').addEventListener('click', function (e) {
		currentButton = e.target;
		save(currentButton);
		run(e);
	});

	var toolbox = {
		kind: 'categoryToolbox',
		contents: [
			{
				kind: 'category',
				name: 'Logic',
				categorystyle: 'logic_category',
				contents: [
					{
						kind: 'category',
						name: 'If',
						categorystyle: 'logic_category',
						contents: [
							{
								kind: 'block',
								type: 'controls_if',
							},
							{
								kind: 'block',
								type: 'controls_if',
								extraState: {
									hasElse: 'true',
								},
							},
							{
								kind: 'block',
								type: 'controls_if',
								extraState: {
									hasElse: 'true',
									elseIfCount: 1,
								},
							},
						],
					},
					{
						kind: 'category',
						name: 'Boolean',
						categorystyle: 'logic_category',
						contents: [
							{
								kind: 'block',
								type: 'logic_compare',
							},
							{
								kind: 'block',
								type: 'logic_operation',
							},
							{
								kind: 'block',
								type: 'logic_negate',
							},
							{
								kind: 'block',
								type: 'logic_boolean',
							},
							{
								kind: 'block',
								type: 'logic_null',
							},
							{
								kind: 'block',
								type: 'logic_ternary',
							},
						],
					},
				],
			},
			{
				kind: 'category',
				name: 'Loops',
				categorystyle: 'loop_category',
				contents: [
					{
						kind: 'block',
						type: 'controls_repeat_ext',
						inputs: {
							TIMES: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 10,
									},
								},
							},
						},
					},
					{
						kind: 'block',
						type: 'controls_whileUntil',
					},
					{
						kind: 'block',
						type: 'controls_for',
						fields: {
							VAR: 'i',
						},
						inputs: {
							FROM: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 1,
									},
								},
							},
							TO: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 10,
									},
								},
							},
							BY: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 1,
									},
								},
							},
						},
					},
					{
						kind: 'block',
						type: 'controls_forEach',
					},
					{
						kind: 'block',
						type: 'controls_flow_statements',
					},
				],
			},
			{
				kind: 'category',
				name: 'Math',
				categorystyle: 'math_category',
				contents: [
					{
						kind: 'block',
						type: 'math_number',
						fields: {
							NUM: 123,
						},
					},
					{
						kind: 'block',
						type: 'math_arithmetic',
						fields: {
							OP: 'ADD',
						},
					},
					{
						kind: 'block',
						type: 'math_single',
						fields: {
							OP: 'ROOT',
						},
					},
					{
						kind: 'block',
						type: 'math_trig',
						fields: {
							OP: 'SIN',
						},
					},
					{
						kind: 'block',
						type: 'math_constant',
						fields: {
							CONSTANT: 'PI',
						},
					},
					{
						kind: 'block',
						type: 'math_number_property',
						extraState: '<mutation divisor_input="false"></mutation>',
						fields: {
							PROPERTY: 'EVEN',
						},
					},
					{
						kind: 'block',
						type: 'math_round',
						fields: {
							OP: 'ROUND',
						},
					},
					{
						kind: 'block',
						type: 'math_on_list',
						extraState: '<mutation op="SUM"></mutation>',
						fields: {
							OP: 'SUM',
						},
					},
					{
						kind: 'block',
						type: 'math_modulo',
					},
					{
						kind: 'block',
						type: 'math_constrain',
						inputs: {
							LOW: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 1,
									},
								},
							},
							HIGH: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 100,
									},
								},
							},
						},
					},
					{
						kind: 'block',
						type: 'math_random_int',
						inputs: {
							FROM: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 1,
									},
								},
							},
							TO: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 100,
									},
								},
							},
						},
					},
					{
						kind: 'block',
						type: 'math_random_float',
					},
					{
						kind: 'block',
						type: 'math_atan2',
					},
				],
			},
			{
				kind: 'category',
				name: 'Lists',
				categorystyle: 'list_category',
				contents: [
					{
						kind: 'block',
						type: 'lists_create_empty',
					},
					{
						kind: 'block',
						type: 'lists_create_with',
						extraState: {
							itemCount: 3,
						},
					},
					{
						kind: 'block',
						type: 'lists_repeat',
						inputs: {
							NUM: {
								block: {
									type: 'math_number',
									fields: {
										NUM: 5,
									},
								},
							},
						},
					},
					{
						kind: 'block',
						type: 'lists_length',
					},
					{
						kind: 'block',
						type: 'lists_isEmpty',
					},
					{
						kind: 'block',
						type: 'lists_indexOf',
						fields: {
							END: 'FIRST',
						},
					},
					{
						kind: 'block',
						type: 'lists_getIndex',
						fields: {
							MODE: 'GET',
							WHERE: 'FROM_START',
						},
					},
					{
						kind: 'block',
						type: 'lists_setIndex',
						fields: {
							MODE: 'SET',
							WHERE: 'FROM_START',
						},
					},
				],
			},
			{
				kind: 'category',
				name: 'Inputs',
				colour: '%{BKY_TEXTS_HUE}',
				contents: [
					{
						kind: 'block',
						type: 'text',
					},
					{
						kind: 'block',
						type: 'text_prompt_ext',
						VALUE: {
							name: 'text',
							shadow: {
								type: 'text',
								fields: {
									TEXT: 'abc',
								},
							},
						},
					},
				],
			},
			{
				kind: 'sep',
			},
			{
				kind: 'category',
				name: 'Variables',
				categorystyle: 'variable_category',
				custom: 'VARIABLE',
			},
			{
				kind: 'category',
				name: 'Functions',
				categorystyle: 'procedure_category',
				custom: 'PROCEDURE',
			},
			{
				kind: 'category',
				name: 'Library',
				expanded: 'true',
				contents: [
					{
						kind: 'category',
						name: 'Randomize',
						contents: [
							{
								kind: 'block',
								type: 'procedures_defnoreturn',
								extraState: {
									params: [
										{
											name: 'list',
										},
									],
								},
								icons: {
									comment: {
										text: 'Describe this function...',
										pinned: false,
										height: 80,
										width: 160,
									},
								},
								fields: {
									NAME: 'randomize',
								},
								inputs: {
									STACK: {
										block: {
											type: 'controls_for',
											fields: {
												VAR: {
													name: 'x',
												},
											},
											inputs: {
												FROM: {
													block: {
														type: 'math_number',
														fields: {
															NUM: 1,
														},
													},
												},
												TO: {
													block: {
														type: 'lists_length',
														inline: false,
														inputs: {
															VALUE: {
																block: {
																	type: 'variables_get',
																	fields: {
																		VAR: {
																			name: 'list',
																		},
																	},
																},
															},
														},
													},
												},
												BY: {
													block: {
														type: 'math_number',
														fields: {
															NUM: 1,
														},
													},
												},
												DO: {
													block: {
														type: 'variables_set',
														inline: false,
														fields: {
															VAR: {
																name: 'y',
															},
														},
														inputs: {
															VALUE: {
																block: {
																	type: 'math_random_int',
																	inputs: {
																		FROM: {
																			block: {
																				type: 'math_number',
																				fields: {
																					NUM: 1,
																				},
																			},
																		},
																		TO: {
																			block: {
																				type: 'lists_length',
																				inline: false,
																				inputs: {
																					VALUE: {
																						block: {
																							type: 'variables_get',
																							fields: {
																								VAR: {
																									name: 'list',
																								},
																							},
																						},
																					},
																				},
																			},
																		},
																	},
																},
															},
														},
														next: {
															block: {
																type: 'variables_set',
																inline: false,
																fields: {
																	VAR: {
																		name: 'temp',
																	},
																},
																inputs: {
																	VALUE: {
																		block: {
																			type: 'lists_getIndex',
																			fields: {
																				MODE: 'GET',
																				WHERE: 'FROM_START',
																			},
																			inputs: {
																				VALUE: {
																					block: {
																						type: 'variables_get',
																						fields: {
																							VAR: {
																								name: 'list',
																							},
																						},
																					},
																				},
																				AT: {
																					block: {
																						type: 'variables_get',
																						fields: {
																							VAR: {
																								name: 'y',
																							},
																						},
																					},
																				},
																			},
																		},
																	},
																},
																next: {
																	block: {
																		type: 'lists_setIndex',
																		inline: false,
																		fields: {
																			MODE: 'SET',
																			WHERE: 'FROM_START',
																		},
																		inputs: {
																			LIST: {
																				block: {
																					type: 'variables_get',
																					fields: {
																						VAR: {
																							name: 'list',
																						},
																					},
																				},
																			},
																			AT: {
																				block: {
																					type: 'variables_get',
																					fields: {
																						VAR: {
																							name: 'y',
																						},
																					},
																				},
																			},
																			TO: {
																				block: {
																					type: 'lists_getIndex',
																					fields: {
																						MODE: 'GET',
																						WHERE: 'FROM_START',
																					},
																					inputs: {
																						VALUE: {
																							block: {
																								type: 'variables_get',
																								fields: {
																									VAR: {
																										name: 'list',
																									},
																								},
																							},
																						},
																						AT: {
																							block: {
																								type: 'variables_get',
																								fields: {
																									VAR: {
																										name: 'x',
																									},
																								},
																							},
																						},
																					},
																				},
																			},
																		},
																		next: {
																			block: {
																				type: 'lists_setIndex',
																				inline: false,
																				fields: {
																					MODE: 'SET',
																					WHERE: 'FROM_START',
																				},
																				inputs: {
																					LIST: {
																						block: {
																							type: 'variables_get',
																							fields: {
																								VAR: {
																									name: 'list',
																								},
																							},
																						},
																					},
																					AT: {
																						block: {
																							type: 'variables_get',
																							fields: {
																								VAR: {
																									name: 'x',
																								},
																							},
																						},
																					},
																					TO: {
																						block: {
																							type: 'variables_get',
																							fields: {
																								VAR: {
																									name: 'temp',
																								},
																							},
																						},
																					},
																				},
																			},
																		},
																	},
																},
															},
														},
													},
												},
											},
										},
									},
								},
							},
						],
					},
					{
						kind: 'category',
						name: 'Print',
						contents: [
							{
								kind: 'block',
								type: 'text_print',
								inputs: {
									TEXT: {
										block: {
											type: 'text',
											fields: {
												TEXT: "Add some text here!",
											},
										},
									},
								},
							},
						],
					},
				],
			},
		],
	};

	const theme = Blockly.Theme.defineTheme('themeName', {
		'base': Blockly.Themes.Classic,
		'fontStyle': {
			'family': 'Mona Sans, serif',
			'size': 14
		},
		'startHats': true
	});

	Blockly.inject('blocklyDiv', {
		toolbox: toolbox,
		scrollbars: false,
		toolboxPosition: 'start',
		theme: theme
	});
})();
